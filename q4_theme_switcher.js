// Q4 - Theme Switcher using setAttribute and data-theme on <body>
const themeButtons = document.querySelectorAll('.theme-btn');
const bodyEl = document.body;

function applyTheme(themeName) {
  // apply class and data attribute using setAttribute()
  bodyEl.setAttribute('class', themeName);
  bodyEl.setAttribute('data-theme', themeName);
}

themeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const selected = btn.dataset.theme;
    applyTheme(selected);
  });
});

// Initialize theme if none set
if (!bodyEl.getAttribute('data-theme')) applyTheme('light');
