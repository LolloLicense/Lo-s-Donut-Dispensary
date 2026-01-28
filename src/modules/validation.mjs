//------------------------------------------------------
//Regex patterns
//------------------------------------------------------
const patterns = {
  firstName: /^.{2,50}$/,
  lastName: /^.{2,50}$/,
  street: /^.{2,80}$/,
  postalCode: /^\d{3}\s?\d{2}$/, // swedish format
  city: /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ\s'-]{1,49}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  phoneSE: /^\d{9}$/, // Swedish format
  invoiceId: /^(?:19|20)\d{2}[- ]?(?:0[1-9]|1[0-2])[- ]?(?:0[1-9]|[12]\d|3[01])[- ]?\d{4}$/,
};

//------------------------------------------------------
//Helpers
//------------------------------------------------------

//gets my p tags (error) from DOM and conects to inputfield
function getErrorEl(inputEl) {
  const nextEl = inputEl.nextElementSibling;
  if (nextEl?.classList?.contains('field-error')) return nextEl;

  // lifewest
  return inputEl.closest('.field')?.querySelector('.field-error') ?? null;
}

// function for my errortext
function getBaseText(errEl) {
  if (!errEl.dataset.base) errEl.dataset.base = errEl.textContent.trim();
  return errEl.dataset.base || 'Invalid value';
}

//function for how to write basetext out when wrong input( valid & invalid)
function setFieldState(inputEl, isValid, hint = '') {
  const errEl = getErrorEl(inputEl);
  //Marking correct state
  inputEl.setAttribute('aria-invalid', String(!isValid));
  // toggle invalid class on element
  inputEl.closest('.field')?.classList.toggle('is-invalid', !isValid);

  //if nothing compares - abort mission
  if (!errEl) return;
  //if all is correctly typed hide errortext and restets textcontent
  if (isValid) {
    errEl.hidden = true;
    errEl.textContent = '';
    return;
  }
  // if not correctly typed field get errortext
  const baseText = getBaseText(errEl);
  //and then show it
  errEl.hidden = false;
  // how errortext is written
  errEl.textContent = `${baseText} e.g. ${hint}`;
}

//------------------------------------------------------
//Inits
//------------------------------------------------------

//connects validation to checkoutform
export function initValidation(checkoutForm, { onValidSubmit } = {}) {
  // making sure that where acually got inputfield
  if (!(checkoutForm instanceof HTMLFormElement)) return;

  // getting button from dom
  const placeOrderBtn = checkoutForm.querySelector('#placeOrderBtn');
  if (!placeOrderBtn) return;

  placeOrderBtn.disabled = false; // always clickable
  placeOrderBtn.setAttribute('aria-disabled', 'true'); // start: pretend to be disabled
  placeOrderBtn.classList.add('is-disabled'); // will style to toggle disable & enable

  // My little config list - connects what regex goes where, transform to normalice value
  const fields = [
    { selector: '#firstName', pattern: patterns.firstName, required: true },
    { selector: '#lastName', pattern: patterns.lastName, required: true },
    { selector: '#street', pattern: patterns.street, required: true },
    { selector: '#postalCode', pattern: patterns.postalCode, required: true },
    { selector: '#city', pattern: patterns.city, required: true },
    { selector: '#email', pattern: patterns.email, required: true },
    { selector: '#phone', pattern: patterns.phoneSE, required: true, transform: v => v.replace(/\D/g, '') },
    { selector: '#invoiceId', pattern: patterns.invoiceId, required: false, transform: v => v.trim() },
    { selector: '#gdprConsent', required: true, type: 'checkbox' },
  ];

  //Making sure user dont get harrast by errormsg
  const visited = new WeakSet();

  function validateField(cfg, { showError = true } = {}) {
    const inputEl = checkoutForm.querySelector(cfg.selector);
    if (!inputEl) return true;

    // Special-case: checkbox (GDPR)
    if (cfg.type === 'checkbox') {
      const isValid = inputEl.checked === true;
      //only show error if user has visited the field
      if (showError && visited.has(inputEl)) {
        setFieldState(inputEl, isValid);
      }
      return isValid;
    }

    const raw = String(inputEl.value ?? '');
    const value = cfg.transform ? cfg.transform(raw) : raw.trim();

    // if field requried or optional
    //optional-ok
    if (!cfg.required && value.length === 0) {
      if (showError && visited.has(inputEl)) setFieldState(inputEl, true);
      return true;
    }
    //requried - not ok
    if (cfg.required && value.length === 0) {
      if (showError && visited.has(inputEl)) setFieldState(inputEl, false, inputEl.placeholder || 'Required');
      return false;
    }
    // regex pattern test
    const isValid = cfg.pattern.test(value);

    // print errortext
    if (showError && visited.has(inputEl)) {
      setFieldState(inputEl, isValid, inputEl.placeholder || 'Check format');
    }
    return isValid;
  }
  // validation all cfg fields
  function validateAll({ showError = true } = {}) {
    return fields.every(cfg => validateField(cfg, { showError }));
  }
  //updating the buttons "fake" enable/disable
  function updateSubmitState() {
    //button will only toggle the disable for css
    const allValid = validateAll({ showError: false });
    placeOrderBtn.setAttribute('aria-disabled', String(!allValid));
    placeOrderBtn.classList.toggle('is-disabled', !allValid);
  }
  //connectiong my blurs to show presumed wrongs in inputs
  fields.forEach(cfg => {
    const inputEl = checkoutForm.querySelector(cfg.selector);
    if (!inputEl) return;

    inputEl.addEventListener('blur', () => {
      visited.add(inputEl);
      validateField(cfg, { showError: true });
      updateSubmitState();
    });

    // live update om wrongfull input on everyting
    const liveEvent = cfg.type === 'checkbox' ? 'change' : 'input';
    inputEl.addEventListener(liveEvent, () => {
      if (visited.has(inputEl)) validateField(cfg, { showError: true });
      updateSubmitState();
    });
  });
  // shows all errors / wrog inputs & stops submits & moves focus to first error
  checkoutForm.addEventListener('submit', e => {
    e.preventDefault();
    let firstInvalid = null;

    fields.forEach(cfg => {
      const inputEl = checkoutForm.querySelector(cfg.selector);
      if (!inputEl) return;

      //mark filed as visited
      visited.add(inputEl);
      const ok = validateField(cfg, { showError: true });
      if (!ok && !firstInvalid) firstInvalid = inputEl;
    });
    //if something wrongfully printed in fields - stop submit & fokus on first error
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    onValidSubmit?.();
  });
  //init state
  updateSubmitState();
}
