(function () {
  'use strict';
  const form = document.getElementById('contact-form');
  if (!form) return;
  const dialog = document.getElementById('contact-dialog');
  const openers = document.querySelectorAll('[data-contact-open]');
  const closer = dialog && dialog.querySelector('[data-contact-close]');
  let lastTrigger;

  function closeDialog() {
    if (!dialog || !dialog.open) return;
    dialog.close();
    if (lastTrigger) lastTrigger.focus();
  }

  openers.forEach((trigger) => trigger.addEventListener('click', (event) => {
    if (!dialog || typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    lastTrigger = trigger;
    dialog.showModal();
    form.elements.name.focus();
  }));
  if (closer) closer.addEventListener('click', closeDialog);
  if (dialog) dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });
  const status = document.getElementById('form-status');
  const submit = form.querySelector('button[type="submit"]');
  const fields = ['name', 'email', 'businessName', 'websiteUrl', 'helpWith'];

  function clearErrors() {
    fields.forEach((name) => {
      const input = form.elements[name];
      const message = document.getElementById(name + '-error');
      input.removeAttribute('aria-invalid');
      message.textContent = '';
    });
  }

  function showErrors(errors) {
    let first;
    Object.keys(errors).forEach((name) => {
      const input = form.elements[name];
      const message = document.getElementById(name + '-error');
      if (!input || !message) return;
      input.setAttribute('aria-invalid', 'true');
      message.textContent = errors[name];
      if (!first) first = input;
    });
    if (first) first.focus();
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    clearErrors();
    status.className = 'form-status';
    status.textContent = '';
    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');
    try {
      const inquiry = Object.fromEntries(new FormData(form).entries());
      const address = inquiry.websiteUrl.trim();
      inquiry.websiteUrl = /^[^\s/:@]+\.[^\s/:@]+(?:[/?#]|$)/.test(address)
        ? 'https://' + address
        : address;
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(inquiry)
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.ok !== true) {
        if (data.errors) showErrors(data.errors);
        status.className = 'form-status form-status-error';
        status.textContent = data.message || 'Please check the form and try again.';
        status.focus();
        return;
      }
      form.reset();
      status.className = 'form-status form-status-success';
      status.innerHTML = "<strong>Thanks for reaching out!</strong><br>I've received your consultation request. I'll be in touch personally to find a time that works for you. I look forward to learning more about your business.";
      status.focus();
    } catch (error) {
      status.className = 'form-status form-status-error';
      status.textContent = 'The form could not be submitted. Please email zac@zacemmel.com instead.';
      status.focus();
    } finally {
      submit.disabled = false;
      submit.removeAttribute('aria-busy');
    }
  });
}());
