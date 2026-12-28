(() => {
  const menu = document.getElementById('menu-toggle');
  const sidebar = document.getElementById('sidebar');
  const theme = document.getElementById('theme-toggle');
  menu?.addEventListener('click', () => {
    const open = sidebar.classList.toggle('is-open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Luk menu' : 'Åbn menu');
  });
  theme?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('zz-theme', next); } catch(e) {}
  });
})();
