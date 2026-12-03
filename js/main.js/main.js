(function () {
  'use strict';

  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('menu').closest('.nav');

  function closeMenu() {
    if (!navToggle) return;
    navToggle.setAttribute('aria-expanded', 'false');
    nav.setAttribute('data-open', 'false');
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = navToggle.getAttribute('aria-expanded') === 'true';
      var next = open ? 'false' : 'true';
      navToggle.setAttribute('aria-expanded', next);
      nav.setAttribute('data-open', next);
    });

    nav.querySelectorAll('.menu-link').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  var form = document.getElementById('contactForm');
  if (form) {
    var emailInput = document.getElementById('field-email');
    var emailError = document.getElementById('emailError');

    function validateEmail(value) {
      var at = value.indexOf('@');
      return at > 0 && at < value.length - 1 && value.indexOf('@', at + 1) === -1;
    }

    function setEmailInvalid(invalid) {
      emailInput.closest('.field').classList.toggle('invalid', invalid);
      if (emailError) emailError.hidden = !invalid;
      emailInput.setAttribute('aria-invalid', String(invalid));
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('field-name');
      var message = document.getElementById('field-message');
      var valid = true;

      setEmailInvalid(false);

      if (!name.value.trim()) {
        name.closest('.field').classList.add('invalid');
        valid = false;
      } else {
        name.closest('.field').classList.remove('invalid');
      }

      if (!message.value.trim()) {
        message.closest('.field').classList.add('invalid');
        valid = false;
      } else {
        message.closest('.field').classList.remove('invalid');
      }

      if (!validateEmail(emailInput.value.trim())) {
        setEmailInvalid(true);
        valid = false;
      }

      if (!valid) return;

      var status = document.createElement('p');
      status.className = 'form-status ok';
      status.textContent = 'Спасибо! Сообщение отправлено. Я отвечу на ваш email.';
      form.appendChild(status);
      form.reset();
      closeMenu();
    });

    emailInput.addEventListener('blur', function () {
      var value = emailInput.value.trim();
      if (value.length > 0 && !validateEmail(value)) {
        setEmailInvalid(true);
      }
    });
  }
})();
