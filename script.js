const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');

function updateThemeButton() {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  themeToggle.setAttribute('aria-label', 'Switch to ' + nextTheme + ' mode');
}

updateThemeButton();
themeToggle.hidden = false;

themeToggle.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = theme;
  updateThemeButton();
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // The current page still changes theme when storage is unavailable.
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
