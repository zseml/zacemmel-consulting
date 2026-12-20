(function () {
  'use strict';
  if (location.pathname === '/services/' && location.hash === '#redesign') {
    history.replaceState(null, '', '/services/#website-quality');
    document.getElementById('website-quality')?.scrollIntoView();
  }
  const button = document.querySelector('.menu-toggle');
  const navigation = document.getElementById('main-navigation');
  if (!button || !navigation) return;

  button.addEventListener('click', function () {
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    button.querySelector('.sr-only').textContent = open ? 'Open menu' : 'Close menu';
    navigation.classList.toggle('is-open', !open);
  });

  navigation.addEventListener('click', function (event) {
    if (!event.target.closest('a')) return;
    button.setAttribute('aria-expanded', 'false');
    button.querySelector('.sr-only').textContent = 'Open menu';
    navigation.classList.remove('is-open');
  });
}());
