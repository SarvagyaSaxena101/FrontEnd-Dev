// Q3 - Multi-Step Form with Next/Back and validation, shows summary upon completion
const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const step3 = document.getElementById('step3');
const summary = document.getElementById('summary');

const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

function showStep(stepEl) {
  [step1, step2, step3, summary].forEach(el => el.classList.remove('active'));
  stepEl.classList.add('active');
}

function validateName() {
  const value = nameInput.value.trim();
  if (!value) { nameError.textContent = 'Name is required'; return false; }
  nameError.textContent = '';
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  const valid = value.includes('@') && value.indexOf('@') > 0;
  if (!value) { emailError.textContent = 'Email is required'; return false; }
  if (!valid) { emailError.textContent = 'Enter a valid email containing @'; return false; }
  emailError.textContent = '';
  return true;
}

function validatePassword() {
  const value = passwordInput.value;
  if (!value) { passwordError.textContent = 'Password is required'; return false; }
  if (value.length < 6) { passwordError.textContent = 'Password must be at least 6 characters'; return false; }
  passwordError.textContent = '';
  return true;
}

// Next / Back buttons
document.getElementById('next1').addEventListener('click', () => {
  if (validateName()) showStep(step2);
});
document.getElementById('back2').addEventListener('click', () => showStep(step1));
document.getElementById('next2').addEventListener('click', () => {
  if (validateEmail()) showStep(step3);
});
document.getElementById('back3').addEventListener('click', () => showStep(step2));
document.getElementById('finish').addEventListener('click', () => {
  const valid = validatePassword();
  if (!valid) return;
  // Show summary
  summary.innerHTML = `<h3>Summary</h3>
    <p><strong>Name:</strong> ${escapeHtml(nameInput.value.trim())}</p>
    <p><strong>Email:</strong> ${escapeHtml(emailInput.value.trim())}</p>
    <p><strong>Password:</strong> ${'*'.repeat(passwordInput.value.length)}</p>`;
  showStep(summary);
});

// Live validation: remove errors as user types
nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
passwordInput.addEventListener('input', validatePassword);

function escapeHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
