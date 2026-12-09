const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
if (menu && nav) {
  menu.hidden = false;
  const compact = window.matchMedia('(max-width: 700px)');
  function closeMenu() { nav.dataset.collapsed = 'true'; menu.setAttribute('aria-expanded', 'false'); }
  function syncMenu() { if (compact.matches) closeMenu(); else { delete nav.dataset.collapsed; menu.setAttribute('aria-expanded', 'false'); } }
  menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); nav.dataset.collapsed = String(!open); });
  nav.addEventListener('click', event => { if (event.target.closest('a') && compact.matches) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && compact.matches && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
  compact.addEventListener('change', syncMenu);
  syncMenu();
}
document.querySelector('#year').textContent = new Date().getFullYear();
