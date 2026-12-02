(() => {
  const menu = document.getElementById('menu');
  const opener = document.querySelector('.menu-open');
  if (!menu || !opener || !menu.showModal) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let timer = 0;

  const show = () => {
    clearTimeout(timer);
    if (!menu.open) menu.showModal();
    opener.setAttribute('aria-expanded', 'true');
    // Commit the transparent start state first, or the fade has nothing to run from.
    menu.getBoundingClientRect();
    menu.classList.add('is-open');
  };
  const hide = () => {
    if (!menu.open) return;
    menu.classList.remove('is-open');
    opener.setAttribute('aria-expanded', 'false');
    clearTimeout(timer);
    timer = setTimeout(() => menu.close(), still.matches ? 0 : 200);
  };

  opener.addEventListener('click', show);
  menu.querySelector('.menu-close').addEventListener('click', hide);
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) hide(); });
  // A modal dialog lets Tab leave for the browser's own controls; wrapping keeps it inside the panel.
  menu.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const items = [...menu.querySelectorAll('button, a[href]')];
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  // Escape would close the dialog at once; cancelling it lets the fade run.
  menu.addEventListener('cancel', (e) => { e.preventDefault(); hide(); });
  menu.addEventListener('close', () => {
    menu.classList.remove('is-open');
    opener.setAttribute('aria-expanded', 'false');
  });
  matchMedia('(min-width: 601px)').addEventListener('change', (e) => { if (e.matches && menu.open) menu.close(); });
})();
