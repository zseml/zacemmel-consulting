(function () {
  'use strict';
  const form = document.getElementById('contact-form');
  if (!form) return;
  const dialog = document.getElementById('contact-dialog');
  const openers = document.querySelectorAll('[data-contact-open]');
  const closers = dialog ? dialog.querySelectorAll('[data-contact-close]') : [];
  const closer = closers[0];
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
  closers.forEach((button) => button.addEventListener('click', closeDialog));
  if (dialog) dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });
  const status = document.getElementById('form-status');
  const submit = form.querySelector('button[type="submit"]');
  const isProductionHost = ['zacemmel.com', 'www.zacemmel.com'].includes(window.location.hostname);
  const localDemoMode = !isProductionHost
    ? new URLSearchParams(window.location.search).get('contact-demo')
    : '';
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
    submit.classList.add('is-submitting');
    submit.textContent = 'Sending...';
    try {
      const inquiry = Object.fromEntries(new FormData(form).entries());
      const address = inquiry.websiteUrl.trim();
      inquiry.websiteUrl = /^[^\s/:@]+\.[^\s/:@]+(?:[/?#]|$)/.test(address)
        ? 'https://' + address
        : address;
      const response = localDemoMode
        ? await new Promise((resolve) => {
          window.setTimeout(() => resolve({
            ok: localDemoMode === 'success',
            status: localDemoMode === 'success' ? 201 : 503,
            json: async () => localDemoMode === 'success'
              ? { ok: true }
              : { message: 'Demo error: the simulated service is unavailable.' }
          }), 900);
        })
        : await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(inquiry)
        });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.ok !== true) {
        if (data.errors) showErrors(data.errors);
        status.className = 'form-status form-status-error';
        status.textContent = data.message || (response.status >= 500
          ? 'The consultation service is temporarily unavailable. Please email zac@zacemmel.com instead.'
          : 'Please check the form and try again.');
        status.focus();
        return;
      }
      form.reset();
      status.className = 'form-status form-status-success';
      status.textContent = 'Your consultation request was submitted.';
      if (dialog && typeof dialog.showModal === 'function') {
        dialog.showModal();
        const done = dialog.querySelector('[data-contact-close]:not(.dialog-close)');
        (done || closer).focus();
      } else status.focus();
    } catch (error) {
      status.className = 'form-status form-status-error';
      status.textContent = 'The form could not be submitted. Please email zac@zacemmel.com instead.';
      status.focus();
    } finally {
      submit.disabled = false;
      submit.removeAttribute('aria-busy');
      submit.classList.remove('is-submitting');
      submit.textContent = 'Request Free Consultation';
    }
  });
}());
