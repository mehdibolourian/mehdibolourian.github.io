/* Shared navigation, theme and filters. No dependencies. */
const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
function syncTheme() {
  const light = root.dataset.theme === 'light';
  if (themeToggle) {
    themeToggle.querySelector('.theme-label').textContent = light ? 'Dark' : 'Light';
    themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f4f4f2' : '#151719');
}
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('academic-theme', next); } catch (_) {}
    syncTheme();
  });
}
syncTheme();

const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  function closeMenu() {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && links.classList.contains('open')) {
      closeMenu();
      toggle.focus();
    }
  });
  links.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
}

const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const active = link.getAttribute('href') === page;
  link.classList.toggle('active', active);
  if (active) link.setAttribute('aria-current', 'page');
  else link.removeAttribute('aria-current');
});

document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    tab.closest('.filter-group').querySelectorAll('.filter-tab').forEach(button => {
      const active = button === tab;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const filter = tab.dataset.filter;
    document.querySelectorAll('[data-category]').forEach(item => {
      item.hidden = filter !== 'all' && item.dataset.category !== filter;
    });
    document.querySelectorAll('.publication-year').forEach(year => {
      year.hidden = !year.querySelector('[data-category]:not([hidden])');
    });
  });
});
