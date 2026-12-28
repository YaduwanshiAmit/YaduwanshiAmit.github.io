/** viewer.js — photos open large. Where the browser supports it, the picture grows out of the page. */
export function initViewer(dialog) {
  const links = [...document.querySelectorAll('[data-zoom]')];
  if (!dialog?.showModal || !links.length) return;
  const big = dialog.querySelector('img');
  const note = dialog.querySelector('p');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let at = 0;

  const show = (i) => {
    at = (i + links.length) % links.length;
    const small = links[at].querySelector('img');
    big.src = links[at].href;
    big.width = +small.getAttribute('width');
    big.height = +small.getAttribute('height');
    big.alt = small.alt;
    note.textContent = links[at].closest('figure').querySelector('figcaption').innerText.replace(/\s*\n\s*/g, '. ');
  };
  // morph `from` into `to` while `change` runs
  const morph = async (from, to, change) => {
    if (!document.startViewTransition || calm.matches) return change();
    from.style.viewTransitionName = 'photo';
    const t = document.startViewTransition(async () => { from.style.viewTransitionName = ''; change(); to.style.viewTransitionName = 'photo'; await big.decode().catch(() => {}); });
    await t.finished.catch(() => {});
    to.style.viewTransitionName = '';
  };
  const close = () => {
    const small = links[at].querySelector('img');
    const r = small.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) links[at].scrollIntoView({ block: 'center', behavior: 'instant' });
    morph(big, small, () => dialog.close());
  };

  links.forEach((a, i) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    morph(a.querySelector('img'), big, () => { show(i); dialog.showModal(); });
  }));
  dialog.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  dialog.addEventListener('click', (e) => {
    const step = e.target.dataset.step;
    if (step) show(at + +step);
    else if (e.target !== big && !e.target.closest('p')) close();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'ArrowLeft') show(at - 1);
  });
}
