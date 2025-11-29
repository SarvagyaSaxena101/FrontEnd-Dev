// Q2 - Live Character Counter with warning and preventDefault behavior
const textarea = document.getElementById('textArea');
const counter = document.getElementById('counter');
const resetBtn = document.getElementById('resetBtn');
const MAX = 100;

function updateCounter() {
  const remaining = MAX - textarea.value.length;
  counter.textContent = remaining;
  counter.classList.remove('warn', 'danger');
  if (remaining <= 0) {
    counter.classList.add('danger');
  } else if (remaining <= 20) {
    counter.classList.add('warn');
  }
}

// Prevent further typing when at limit using keydown preventDefault
textarea.addEventListener('keydown', (e) => {
  const valueLength = textarea.value.length;
  const allowedControl = ['Backspace','ArrowLeft','ArrowRight','Delete','Tab'];
  if (valueLength >= MAX && !allowedControl.includes(e.key)) {
    e.preventDefault();
  }
});

// Keep counter updated on input (handles paste)
textarea.addEventListener('input', () => {
  if (textarea.value.length > MAX) {
    textarea.value = textarea.value.slice(0, MAX);
  }
  updateCounter();
});

resetBtn.addEventListener('click', () => {
  textarea.value = '';
  updateCounter();
  textarea.focus();
});

// Initialize
updateCounter();
