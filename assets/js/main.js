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

  // Benefits navigator tabs
  var tabs = document.querySelectorAll('.nav-tab');
  var panels = document.querySelectorAll('.nav-panel');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
        t.setAttribute('tabindex', '-1');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      tab.setAttribute('tabindex', '0');

      panels.forEach(function (panel) {
        var isTarget = panel.id === tab.getAttribute('aria-controls');
        panel.hidden = !isTarget;
        panel.classList.toggle('is-active', isTarget);
      });
    });
  });

  // Ways-to-redeem category filter
  var filterPills = document.querySelectorAll('.filter-pill');
  var rewardPhotos = document.querySelectorAll('.reward-photo');

  filterPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      filterPills.forEach(function (p) {
        p.classList.remove('is-active');
        p.setAttribute('aria-pressed', 'false');
      });
      pill.classList.add('is-active');
      pill.setAttribute('aria-pressed', 'true');

      var filter = pill.getAttribute('data-filter');
      rewardPhotos.forEach(function (photo) {
        var show = filter === 'all' || photo.getAttribute('data-category') === filter;
        photo.classList.toggle('is-hidden', !show);
      });
    });
  });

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
