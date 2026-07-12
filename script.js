const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
const themeToggle = document.querySelector('.theme-toggle');

const setTheme = (isDark) => {
  document.body.classList.toggle('dark-mode', isDark);
  themeToggle.setAttribute('aria-pressed', isDark);
  themeToggle.setAttribute('aria-label', isDark ? 'Enable light mode' : 'Enable dark mode');
  themeToggle.textContent = isDark ? '☼ LIGHT' : '◐ DARK';
  localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
};

setTheme(localStorage.getItem('portfolio-theme') === 'dark');
themeToggle.addEventListener('click', () => setTheme(!document.body.classList.contains('dark-mode')));

toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', isOpen);
  toggle.textContent = isOpen ? 'CLOSE' : 'MENU';
});
document.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = 'MENU';
}));
