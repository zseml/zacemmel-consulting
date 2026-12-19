(function () {
  'use strict';
  const form = document.getElementById('contact-form');
  if (!form) return;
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
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries()))
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (data.errors) showErrors(data.errors);
        status.className = 'form-status form-status-error';
        status.textContent = data.message || 'Please check the form and try again.';
        status.focus();
        return;
      }
      form.reset();
      status.className = 'form-status form-status-success';
      status.textContent = 'Thanks. Your inquiry was received.';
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
