const { app } = require('@azure/functions');
const { TableClient } = require('@azure/data-tables');
const { EmailClient } = require('@azure/communication-email');
const crypto = require('crypto');

const rateBuckets = new Map();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const controlPattern = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;

function json(status, body) {
  return { status, jsonBody: body, headers: { 'Content-Type': 'application/json' } };
}

function clean(value, limit, multiline = false) {
  let text = String(value || '').replace(controlPattern, '').trim();
  if (multiline) {
    text = text.replace(/\r\n?/g, '\n').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n');
  } else {
    text = text.replace(/\s+/g, ' ');
  }
  return text.slice(0, limit);
}

function clientIp(request) {
  return (request.headers.get('x-forwarded-for') || 'unknown').split(',', 1)[0].trim().slice(0, 80) || 'unknown';
}

function rateLimited(ip) {
  const now = Date.now();
  const recent = (rateBuckets.get(ip) || []).filter((stamp) => now - stamp < 3600000);
  if (recent.length >= 5) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  if (rateBuckets.size > 5000) {
    const oldest = [...rateBuckets.entries()].sort((a, b) => a[1].at(-1) - b[1].at(-1))[0];
    if (oldest) rateBuckets.delete(oldest[0]);
  }
  return false;
}

function requiredSetting(name) {
  const value = (process.env[name] || '').trim();
  if (!value) {
    const error = new Error(`Missing required setting: ${name}`);
    error.code = 'configuration_missing';
    throw error;
  }
  return value;
}

function validate(body) {
  const values = {
    name: clean(body.name, 120),
    email: clean(body.email, 254),
    businessName: clean(body.businessName, 160),
    websiteUrl: clean(body.websiteUrl, 500),
    helpWith: clean(body.helpWith, 3000, true)
  };
  const errors = {};
  if (!values.name) errors.name = 'Please enter your name.';
  if (!values.email || !emailPattern.test(values.email)) errors.email = 'Please enter a valid email address.';
  if (values.websiteUrl) {
    try {
      const url = new URL(values.websiteUrl);
      if (!['http:', 'https:'].includes(url.protocol) || !url.hostname || url.username || url.password) {
        errors.websiteUrl = 'Enter a website address like www.example.com or leave this blank.';
      }
    } catch {
      errors.websiteUrl = 'Enter a website address like www.example.com or leave this blank.';
    }
  }
  return { values, errors };
}

async function store(values) {
  const table = TableClient.fromConnectionString(requiredSetting('CONTACT_STORAGE_CONNECTION_STRING'), 'ContactSubmissions');
  try {
    await table.createTable();
  } catch (error) {
    if (error.statusCode !== 409) throw error;
  }
  const entity = {
    partitionKey: 'contact',
    rowKey: crypto.randomUUID(),
    SubmittedAtUtc: new Date().toISOString(),
    Name: values.name,
    Email: values.email,
    BusinessName: values.businessName,
    WebsiteUrl: values.websiteUrl,
    HelpWith: values.helpWith,
    EmailStatus: 'pending'
  };
  await table.createEntity(entity);
  return { table, entity };
}

async function sendEmail(values) {
  const client = new EmailClient(requiredSetting('ACS_CONNECTION_STRING'));
  const sender = requiredSetting('CONTACT_FROM_EMAIL');
  const recipient = requiredSetting('CONTACT_TO_EMAIL');
  const lines = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Business name: ${values.businessName || '(not provided)'}`,
    `Website URL: ${values.websiteUrl || '(not provided)'}`,
    '',
    'What they would like to talk about:',
    values.helpWith || '(not provided)'
  ];
  const poller = await client.beginSend({
    senderAddress: sender,
    recipients: { to: [{ address: recipient }] },
    replyTo: [{ address: values.email }],
    content: { subject: `New consultation request from ${values.name}`, plainText: lines.join('\n'), html: lines.map((line) => line.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')).join('<br>') }
  });
  const result = await poller.pollUntilDone();
  if (!result || result.status !== 'Succeeded') {
    const failure = new Error(`ACS email status: ${result?.status || 'unknown'}`);
    failure.code = result?.error?.code || result?.error?.details?.code || result?.errorCode || `send_${result?.status || 'failed'}`;
    failure.statusCode = result?.error?.statusCode || result?.error?.status || result?.statusCode || result?.status;
    throw failure;
  }
}

app.http('contact', {
  methods: ['POST'],
  authLevel: 'anonymous',
  handler: async (request, context) => {
    const contentLength = request.headers.get('content-length') || '0';
    if (/^\d+$/.test(contentLength) && Number(contentLength) > 12000) return json(413, { message: 'This submission is too large.' });
    if (rateLimited(clientIp(request))) return json(429, { message: 'Too many attempts. Please try again later.' });
    let body;
    try { body = await request.json(); } catch { return json(400, { message: 'Please submit the form again.' }); }
    if (!body || typeof body !== 'object' || clean(body.companySite, 200)) return json(400, { message: 'Please submit the form again.' });
    const { values, errors } = validate(body);
    if (Object.keys(errors).length) return json(422, { message: 'Please correct the highlighted fields.', errors });
    let stored;
    try { stored = await store(values); } catch {
      context.error('contact_storage_failed');
      return json(503, { message: 'We could not save your inquiry. Please try again or email zac@zacemmel.com.' });
    }
    try {
      await sendEmail(values);
      stored.entity.EmailStatus = 'sent';
      await stored.table.updateEntity(stored.entity);
    } catch (error) {
      stored.entity.EmailStatus = 'failed';
      try { await stored.table.updateEntity(stored.entity); } catch { /* preserve the original diagnostic path */ }
      const status = Number.isInteger(error?.statusCode) ? error.statusCode : 'unknown';
      const code = typeof error?.code === 'string'
        ? error.code.slice(0, 80)
        : (typeof error?.name === 'string' ? error.name.slice(0, 80) : 'unknown');
      stored.entity.EmailErrorCode = `${status}:${code}`.slice(0, 120);
      try { await stored.table.updateEntity(stored.entity); } catch { /* preserve the original diagnostic path */ }
      context.error(`contact_notification_failed row=${stored.entity.rowKey} status=${status} code=${code}`);
    }
    return json(201, { ok: true });
  }
});
