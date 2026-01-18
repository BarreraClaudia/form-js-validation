// ---- EMAIL ----

const email = document.querySelector('#email');
const emailError = document.querySelector('.email-error');

email.addEventListener('input', (e) => {
  if (email.validity.valid) {
    emailError.textContent = '';
    emailError.classList.remove('active-error');
  } else {
    showEmailError();
  }
});

function showEmailError() {
  if (email.validity.valueMissing) {
    emailError.textContent = 'You need to enter an email address.';
  } else if (email.validity.typeMismatch) {
    emailError.textContent = 'Entered value needs to be an email address.';
  }

  emailError.classList.add('active-error');
}

// ---- COUNTRY ----

const country = document.querySelector('#country');
const countryError = document.querySelector('.country-error');

country.addEventListener('input', (e) => {
  if (country.validity.valid) {
    countryError.textContent = '';
    countryError.classList.remove('active-error');
  } else {
    showCountryError();
  }
});

function showCountryError() {
  if (country.validity.valueMissing) {
    countryError.textContent = 'You need to enter a Country.';
  }

  countryError.classList.add('active-error');
}

// ---- ZIP CODE ---- (validated for US zip codes only)

const zipCode = document.querySelector('#zip-code');
const zipCodeError = document.querySelector('.zip-code-error');

zipCode.addEventListener('input', (e) => {
  if (zipCode.validity.valid) {
    zipCodeError.textContent = '';
    zipCodeError.classList.remove('active-error');
  } else {
    showZipCodeError();
  }
});

function showZipCodeError() {
  if (zipCode.validity.valueMissing) {
    zipCodeError.textContent = 'You need to enter a zip code.';
  } else if (zipCode.validity.patternMismatch) {
    zipCodeError.textContent =
      'Must be 5-digit code or the extended 9-digit code. For example: 12345 OR 12345-6789';
  }

  zipCodeError.classList.add('active-error');
}

// ---- PASSWORD ----

const password = document.querySelector('#password');
const passwordError = document.querySelector('.password-error');

password.addEventListener('input', (e) => {
  if (password.validity.valid) {
    passwordError.textContent = '';
    passwordError.classList.remove('active-error');
  } else {
    showPasswordError();
  }
});

function showPasswordError() {
  if (password.validity.valueMissing) {
    passwordError.textContent = 'You need to enter a password.';
  } else if (password.validity.patternMismatch) {
    passwordError.textContent =
      'Must be 8 characters. At least one uppercase letter, one lowercase letter, one digit, and one special character';
  }

  passwordError.classList.add('active-error');
}

// ---- CONFIRM PASSWORD ----

const confirmPassword = document.querySelector('#confirm-password');
const confirmPasswordError = document.querySelector('.confirm-password-error');

confirmPassword.addEventListener('input', (e) => {
  if (confirmPassword.validity.valid) {
    confirmPasswordError.textContent = '';
    confirmPasswordError.classList.remove('active-error');
  } else {
    showConfirmPasswordError();
  }

  if (!checkPasswordsMatch()) {
    showConfirmPasswordError();
  }
});

function showConfirmPasswordError() {
  if (confirmPassword.validity.valueMissing) {
    confirmPasswordError.textContent = 'You need to re-enter your password.';
  }

  if (!checkPasswordsMatch()) {
    confirmPasswordError.textContent = 'Passwords do not match';
  }

  confirmPasswordError.classList.add('active-error');
}

function checkPasswordsMatch() {
  return password.value === confirmPassword.value;
}

// ---- SUBMIT ----

const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!email.validity.valid) {
    showEmailError();
  }

  if (!country.validity.valid) {
    showCountryError();
  }

  if (!zipCode.validity.valid) {
    showZipCodeError();
  }

  if (!password.validity.valid) {
    showPasswordError();
  }

  if (!confirmPassword.validity.valid) {
    showConfirmPasswordError();
  }

  if (
    email.validity.valid &&
    country.validity.valid &&
    zipCode.validity.valid &&
    password.validity.valid &&
    confirmPassword.validity.valid &&
    checkPasswordsMatch()
  ) {
    confettiOnSubmitBtn();
  }
});

function confettiOnSubmitBtn() {
  const btn = document.querySelector('.confetti-button');
  const rect = btn.getBoundingClientRect();

  confetti({
    origin: {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
    },
  });
}
