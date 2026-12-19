import json
import logging
import os
import re
import time
import uuid
from datetime import datetime, timezone
from html import escape
from urllib.parse import urlparse

import azure.functions as func

app = func.FunctionApp(http_auth_level=func.AuthLevel.ANONYMOUS)
_rate_buckets = {}
_EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
_CONTROL_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")


def _clean(value, limit, multiline=False):
    value = str(value or "")
    value = _CONTROL_RE.sub("", value).strip()
    if multiline:
        value = re.sub(r"\r\n?", "\n", value)
        value = re.sub(r"[ \t]+", " ", value)
        value = re.sub(r"\n{3,}", "\n\n", value)
    else:
        value = re.sub(r"\s+", " ", value)
    return value[:limit]


def _client_ip(request):
    forwarded = request.headers.get("x-forwarded-for", "")
    return (forwarded.split(",", 1)[0].strip() or "unknown")[:80]


def _rate_limited(ip):
    now = time.monotonic()
    recent = [stamp for stamp in _rate_buckets.get(ip, []) if now - stamp < 3600]
    if len(recent) >= 5:
        _rate_buckets[ip] = recent
        return True
    recent.append(now)
    _rate_buckets[ip] = recent
    if len(_rate_buckets) > 5000:
        oldest = min(_rate_buckets, key=lambda key: _rate_buckets[key][-1])
        del _rate_buckets[oldest]
    return False


def _payload(request):
    try:
        body = request.get_json()
    except ValueError:
        return None
    return body if isinstance(body, dict) else None


def _validate(body):
    values = {
        "name": _clean(body.get("name"), 120),
        "email": _clean(body.get("email"), 254),
        "businessName": _clean(body.get("businessName"), 160),
        "websiteUrl": _clean(body.get("websiteUrl"), 500),
        "helpWith": _clean(body.get("helpWith"), 3000, multiline=True),
    }
    errors = {}
    if not values["name"]:
        errors["name"] = "Please enter your name."
    if not values["email"] or not _EMAIL_RE.fullmatch(values["email"]):
        errors["email"] = "Please enter a valid email address."
    if values["websiteUrl"]:
        parsed = urlparse(values["websiteUrl"])
        if parsed.scheme not in ("http", "https") or not parsed.netloc or parsed.username or parsed.password:
            errors["websiteUrl"] = "Enter a full website URL beginning with https://."
    return values, errors


def _required_setting(name):
    value = os.environ.get(name, "").strip()
    if not value:
        raise RuntimeError(f"Missing required setting: {name}")
    return value


def _store(values, request):
    from azure.data.tables import TableClient

    client = TableClient.from_connection_string(_required_setting("CONTACT_STORAGE_CONNECTION_STRING"), "ContactSubmissions")
    try:
        client.create_table()
    except Exception as error:
        if getattr(error, "status_code", None) != 409:
            raise
    row_key = str(uuid.uuid4())
    entity = {
        "PartitionKey": "contact",
        "RowKey": row_key,
        "SubmittedAtUtc": datetime.now(timezone.utc).isoformat(),
        "Name": values["name"],
        "Email": values["email"],
        "BusinessName": values["businessName"],
        "WebsiteUrl": values["websiteUrl"],
        "HelpWith": values["helpWith"],
        "EmailStatus": "pending",
    }
    client.create_entity(entity)
    return client, entity


def _send_email(values):
    from azure.communication.email import EmailClient

    email_client = EmailClient.from_connection_string(_required_setting("ACS_CONNECTION_STRING"))
    sender = _required_setting("CONTACT_FROM_EMAIL")
    recipient = _required_setting("CONTACT_TO_EMAIL")
    subject = f"New website inquiry from {values['name']}"
    lines = [
        f"Name: {values['name']}",
        f"Email: {values['email']}",
        f"Business name: {values['businessName'] or '(not provided)'}",
        f"Website URL: {values['websiteUrl'] or '(not provided)'}",
        "",
        "What they need help with:",
        values["helpWith"] or "(not provided)",
    ]
    safe_lines = [escape(line).replace("\n", "<br>") for line in lines]
    message = {
        "senderAddress": sender,
        "recipients": {"to": [{"address": recipient}]},
        "content": {"subject": subject, "plainText": "\n".join(lines), "html": "<br>".join(safe_lines)},
        "replyTo": [{"address": values["email"]}],
    }
    email_client.begin_send(message).result()


@app.route(route="contact", methods=["POST"])
def contact(request: func.HttpRequest) -> func.HttpResponse:
    content_length = request.headers.get("content-length", "0")
    if content_length.isdigit() and int(content_length) > 12000:
        return func.HttpResponse(json.dumps({"message": "This submission is too large."}), status_code=413, mimetype="application/json")
    ip = _client_ip(request)
    if _rate_limited(ip):
        return func.HttpResponse(json.dumps({"message": "Too many attempts. Please try again later."}), status_code=429, mimetype="application/json")
    body = _payload(request)
    if body is None:
        return func.HttpResponse(json.dumps({"message": "Please submit the form again."}), status_code=400, mimetype="application/json")
    if _clean(body.get("companySite"), 200):
        return func.HttpResponse(json.dumps({"message": "Please submit the form again."}), status_code=400, mimetype="application/json")
    values, errors = _validate(body)
    if errors:
        return func.HttpResponse(json.dumps({"message": "Please correct the highlighted fields.", "errors": errors}), status_code=422, mimetype="application/json")
    try:
        table, entity = _store(values, request)
    except Exception:
        logging.error("contact_storage_failed")
        return func.HttpResponse(json.dumps({"message": "We could not save your inquiry. Please try again or email zac@zacemmel.com."}), status_code=503, mimetype="application/json")
    try:
        _send_email(values)
        entity["EmailStatus"] = "sent"
        table.update_entity(entity)
    except Exception:
        logging.error("contact_notification_failed row=%s", entity["RowKey"])
    return func.HttpResponse(json.dumps({"ok": True}), status_code=201, mimetype="application/json")
