(() => {
  const form = document.querySelector('.form');
  if (!form) return;

  const email = document.getElementById('email');
  const errorEl = document.getElementById('email-error');

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // success element will be created dynamically if not present
  const SUCCESS_ID = 'email-success';
  let successEl = document.getElementById(SUCCESS_ID);

  function showError(message) {
    // hide success if present
    if (successEl) successEl.style.display = 'none';

    errorEl.textContent = message;
    errorEl.style.display = 'block';
    email.setAttribute('aria-invalid', 'true');
    form.classList.add('form--error');
  }

  function clearError() {
    errorEl.textContent = '';
    errorEl.style.display = 'none';
    email.removeAttribute('aria-invalid');
    form.classList.remove('form--error');
  }

  function showSuccess(message) {
    // create success element if it doesn't exist
    if (!successEl) {
      successEl = document.createElement('span');
      successEl.id = SUCCESS_ID;
      successEl.className = 'form__success';
      successEl.setAttribute('aria-live', 'polite');
      // place after the input row if possible
      const row = form.querySelector('.form__row');
      if (row && row.parentNode) row.parentNode.insertBefore(successEl, row.nextSibling);
      else form.appendChild(successEl);
    }
    // hide any existing error state
    clearError();

    successEl.textContent = message;
    successEl.style.display = 'block';
  }

  function clearSuccess() {
    if (successEl) successEl.style.display = 'none';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = email.value.trim();

    if (!EMAIL_RE.test(value)) {
      showError('Please provide a valid email');
      email.focus();
      return;
    }

    clearError();
    showSuccess('Email sent, thank you.');
    form.classList.add('form--submitted');
    // place fetch/send logic here if needed
    // e.g. fetch(...).then(() => showSuccess(...))
  });

  email.addEventListener('input', () => {
    if (!email.value) {
      clearError();
      clearSuccess();
      return;
    }
    if (EMAIL_RE.test(email.value.trim())) {
      clearError();
    }
    // hide success once user edits the field again
    clearSuccess();
  });
})();