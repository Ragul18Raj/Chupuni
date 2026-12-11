const form = document.getElementById('auth-form');
const nameField = document.getElementById('name-field');
const confirmField = document.getElementById('confirm-field');
const nameInput = document.getElementById('full-name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirm-password');
const passwordHint = document.getElementById('password-hint');
const intro = document.getElementById('auth-intro');
const titleStart = document.getElementById('auth-title-start');
const titleEnd = document.getElementById('auth-title-end');
const submitLabel = document.getElementById('auth-submit-label');
const message = document.getElementById('auth-message');
const loginTab = document.getElementById('login-tab');
const registerTab = document.getElementById('register-tab');

let isRegistering = false;

function setMode(registering) {
  isRegistering = registering;
  nameField.hidden = !registering;
  confirmField.hidden = !registering;
  nameInput.required = registering;
  confirmInput.required = registering;
  passwordInput.autocomplete = registering ? 'new-password' : 'current-password';
  passwordHint.textContent = registering
    ? 'Use 8+ characters with uppercase, lowercase, and a number.'
    : 'Use at least 8 characters.';
  intro.textContent = registering
    ? 'Create an account to start your learning journey.'
    : 'Log in to continue your learning journey.';
  titleStart.textContent = registering ? 'Start' : 'Welcome';
  titleEnd.textContent = registering ? 'learning.' : 'back.';
  submitLabel.textContent = registering ? 'Create account' : 'Log in';
  loginTab.classList.toggle('is-active', !registering);
  registerTab.classList.toggle('is-active', registering);
  loginTab.setAttribute('aria-pressed', String(!registering));
  registerTab.setAttribute('aria-pressed', String(registering));
  message.textContent = '';
  passwordInput.setCustomValidity('');
  confirmInput.setCustomValidity('');
}

loginTab.addEventListener('click', () => setMode(false));
registerTab.addEventListener('click', () => setMode(true));

passwordInput.addEventListener('input', () => {
  passwordInput.setCustomValidity('');
  confirmInput.setCustomValidity('');
});

confirmInput.addEventListener('input', () => confirmInput.setCustomValidity(''));

form.addEventListener('submit', event => {
  event.preventDefault();
  message.textContent = '';

  emailInput.setCustomValidity('');

  const emailValue = emailInput.value.trim();

  if (isRegistering) {
    if (emailValue === '') {
      emailInput.setCustomValidity('Email is required for registration.');
    } 
    else if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(emailValue)) {
      emailInput.setCustomValidity('Please enter a valid Gmail address!');
    }
  }

  if (isRegistering && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(passwordInput.value)) {
    passwordInput.setCustomValidity('Use at least 8 characters, including uppercase, lowercase, and a number.');
  } else {
    passwordInput.setCustomValidity('');
  }

  if (isRegistering && passwordInput.value !== confirmInput.value) {
    confirmInput.setCustomValidity('Passwords do not match.');
  } else {
    confirmInput.setCustomValidity('');
  }

  if (!form.reportValidity()) return;

  message.textContent = 'Your details are valid. Account sign-in is not connected yet.';
  form.reset();
  if (isRegistering) nameInput.focus();
});
