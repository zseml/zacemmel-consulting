(function () {
  'use strict';

  const key = 'ze-tracking-consent-v1';
  let choice;
  let loaded = false;

  try { choice = localStorage.getItem(key); } catch { /* Storage may be unavailable. */ }

  function save(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch { /* Keep the choice for this page. */ }
  }

  function loadTagManager() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-K9X78834';
    document.head.appendChild(script);
  }

  function showChoices() {
    let panel = document.getElementById('tracking-consent');
    if (panel) {
      panel.hidden = false;
      panel.querySelector('[data-tracking-allow]').focus();
      return;
    }
    panel = document.createElement('section');
    panel.id = 'tracking-consent';
    panel.className = 'tracking-consent';
    panel.setAttribute('aria-label', 'Tracking choices');
    panel.innerHTML = '<h2>Tracking choices</h2><p>If you allow tracking, Google Analytics may use cookies and automatically collect contact details available on the page, including details entered in the form. <a href="/privacy/">Read the privacy notice</a>.</p><div class="tracking-consent-actions"><button class="button button-small" type="button" data-tracking-allow>Allow tracking</button><button class="button button-small tracking-decline" type="button" data-tracking-decline>Decline</button></div>';
    panel.querySelector('[data-tracking-allow]').addEventListener('click', function () {
      save('allow');
      panel.hidden = true;
      loadTagManager();
    });
    panel.querySelector('[data-tracking-decline]').addEventListener('click', function () {
      const wasLoaded = loaded;
      save('deny');
      panel.hidden = true;
      if (wasLoaded) location.reload();
    });
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) skipLink.after(panel);
    else document.body.prepend(panel);
  }

  if (choice === 'allow') loadTagManager();
  else if (choice !== 'deny') showChoices();

  document.getElementById('tracking-preferences')?.addEventListener('click', showChoices);
}());
