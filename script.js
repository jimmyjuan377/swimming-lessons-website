/* Leesure Swimming — small bits of interactivity. No dependencies. */
(function () {
  'use strict';

  /* ---- Mobile nav ---- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---- Footer year ---- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---- FAQ: only one open at a time ---- */
  var faqs = document.querySelectorAll('.faq');
  faqs.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqs.forEach(function (other) { if (other !== item) other.open = false; });
    });
  });

  /* ---- Contact form ----
     Validates, then submits to whatever `action` is set on the form.
     Until a real form endpoint is configured (see README), it falls back to
     opening the visitor's mail client with the details pre-filled. */
  var form = document.getElementById('lesson-form');
  if (!form) return;

  var status = form.querySelector('.form-status');
  var required = ['name', 'email', 'swimmer-age'];

  function setError(id, msg) {
    var input = document.getElementById(id);
    var slot = form.querySelector('.err[data-for="' + id + '"]');
    if (!input) return;
    input.closest('.field').classList.toggle('invalid', Boolean(msg));
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (slot) slot.textContent = msg || '';
  }

  function validate() {
    var ok = true;
    required.forEach(function (id) {
      var input = document.getElementById(id);
      if (!input.value.trim()) { setError(id, 'This field is required.'); ok = false; }
      else { setError(id, ''); }
    });
    var email = document.getElementById('email');
    if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
      setError('email', 'Please enter a valid email address.');
      ok = false;
    }
    return ok;
  }

  required.forEach(function (id) {
    var input = document.getElementById(id);
    input.addEventListener('input', function () {
      if (input.closest('.field').classList.contains('invalid')) validate();
    });
  });

  function say(msg, kind) {
    status.textContent = msg;
    status.className = 'form-status ' + (kind || '');
  }

  function mailtoFallback() {
    var to = form.dataset.fallbackEmail || '';
    var data = new FormData(form);
    var lines = [];
    data.forEach(function (value, key) {
      lines.push(key.replace(/_/g, ' ') + ': ' + value);
    });
    var href = 'mailto:' + to +
      '?subject=' + encodeURIComponent('Swim lesson inquiry — ' + (data.get('name') || '')) +
      '&body=' + encodeURIComponent(lines.join('\n'));
    window.location.href = href;
    say('Opening your email app so you can send this to us…', 'ok');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      say('Please fix the highlighted fields.', 'bad');
      var firstBad = form.querySelector('.field.invalid input');
      if (firstBad) firstBad.focus();
      return;
    }

    var endpoint = form.getAttribute('action') || '';
    if (endpoint.indexOf('PLACEHOLDER') !== -1 || !endpoint) {
      mailtoFallback();
      return;
    }

    var button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    say('Sending…');

    fetch(endpoint, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        form.reset();
        say('Thanks! We got your inquiry and will reply shortly.', 'ok');
      })
      .catch(function () {
        say('Something went wrong. Please email us directly at ' + (form.dataset.fallbackEmail || 'our address') + '.', 'bad');
      })
      .finally(function () { button.disabled = false; });
  });
})();
