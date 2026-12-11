// Persist theme across the four independent HTML pages.
const root = document.documentElement;
const themeButton = document.querySelector('#theme');
let saved;
try { saved = localStorage.getItem('portfolio-theme'); } catch (_) {}
function applyTheme(theme) {
  root.dataset.theme = theme;
  themeButton.textContent = theme === 'dark' ? '☀' : '◐';
  themeButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}
applyTheme(saved === 'dark' || saved === 'light' ? saved : 'light');
themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('portfolio-theme', next); } catch (_) {}
});
// Responsive navigation with keyboard dismissal.
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#print')?.addEventListener('click', () => window.print());
// Filter project cards by technology category.
const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let count = 0;
  projects.forEach(project => {
    const visible = button.dataset.filter === 'all' || project.dataset.category.split(' ').includes(button.dataset.filter);
    project.hidden = !visible;
    if (visible) count++;
  });
  document.querySelector('#count').textContent = `${count} project${count === 1 ? '' : 's'}`;
}));
