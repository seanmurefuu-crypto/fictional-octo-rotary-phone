(function () {
  'use strict';

  // Mobile nav toggle
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
      mainNav.classList.toggle('is-open', !isOpen);
    });

    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
        mainNav.classList.remove('is-open');
      });
    });
  }

  // Accordion (FAQ)
  var triggers = document.querySelectorAll('.accordion-trigger');
  triggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var expanded = trigger.getAttribute('aria-expanded') === 'true';
      var panel = document.getElementById(trigger.getAttribute('aria-controls'));

      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  // Waitlist form (client-side only — no backend wired up)
  var form = document.getElementById('waitlist-form');
  var status = document.getElementById('form-status');
  var emailInput = document.getElementById('email');

  if (form && status && emailInput) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var isValid = emailInput.checkValidity();
      emailInput.setAttribute('aria-invalid', String(!isValid));

      if (!isValid) {
        status.textContent = 'Please enter a valid email address.';
        status.className = 'form-status is-error';
        emailInput.focus();
        return;
      }

      status.textContent = "You're on the list — we'll be in touch soon.";
      status.className = 'form-status is-success';
      form.reset();
      emailInput.removeAttribute('aria-invalid');
    });
  }

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
