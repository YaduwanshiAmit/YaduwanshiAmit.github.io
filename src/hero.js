/**
 * hero.js — the lake model turns slowly as the page scrolls.
 * 72 stills on a <canvas>. The stills are transparent with the shadow
 * faded out before the frame edge, so they fit any space without a visible box.
 */
const FRAMES = 72;
const PARALLEL = 6;
const MAX_DPR = 2;
const EASE = 7;                                        // per second; lower = softer
const MODEL = { x: 1064, y: 462, w: 730, h: 880 };     // model centre and the space it needs (shadow included) in a 1600×900 frame

const url = (i) => `${import.meta.env.BASE_URL}hero-frames/frame_${String(i + 1).padStart(4, '0')}.webp`;

export function initHero(section) {
  if (!section) return;
  const canvas = section.querySelector('[data-hero-canvas]');
  const art = section.querySelector('[data-hero-art]');
  const ctx = canvas.getContext('2d');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frames = new Array(FRAMES).fill(null);
  let box = null;
  let now = 0;
  let drawn = null;
  let raf = 0;
  let last = 0;

  const nearest = (i) => {
    for (let d = 0; d < FRAMES; d++) if (frames[i - d] || frames[i + d]) return frames[i - d] || frames[i + d];
    return null;
  };

  function draw(force) {
    const img = nearest(Math.round(now));
    if (!img || !box || (img === drawn && !force)) return;
    const s = Math.min(box.w / MODEL.w, box.h / MODEL.h);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, box.x + box.w / 2 - MODEL.x * s, box.y + box.h / 2 - MODEL.y * s, 1600 * s, 900 * s);
    drawn = img;
  }

  function measure() {
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    const c = canvas.getBoundingClientRect();
    const a = art.getBoundingClientRect();
    canvas.width = Math.round(c.width * dpr);
    canvas.height = Math.round(c.height * dpr);
    ctx.imageSmoothingQuality = 'high';
    box = { x: (a.left - c.left) * dpr, y: (a.top - c.top) * dpr, w: a.width * dpr, h: a.height * dpr };
    draw(true);
    wake();
  }

  function tick(t) {
    const dt = Math.min(0.1, Math.max(0, (t - last) / 1000));
    last = t;
    const run = section.offsetHeight - canvas.clientHeight;
    const top = section.getBoundingClientRect().top - parseFloat(getComputedStyle(canvas.parentElement).top);
    const goal = Math.min(1, Math.max(0, -top / Math.max(1, run))) * (FRAMES - 1);
    now += (goal - now) * (1 - Math.exp(-EASE * dt));
    if (Math.abs(goal - now) < 0.02) now = goal;
    draw();
    raf = now === goal ? 0 : requestAnimationFrame(tick);      // rest when settled
  }
  function wake() {
    if (still || raf) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  async function load(i) {
    const img = new Image();
    img.src = url(i);
    try { await img.decode(); frames[i] = img; draw(); } catch { console.warn('Hero frame did not load:', img.src); }
  }

  new ResizeObserver(measure).observe(art);
  window.addEventListener('scroll', wake, { passive: true });
  load(0).then(async () => {
    if (still) return;
    const queue = [...new Set([8, 4, 2, 1].flatMap((n) => Array.from({ length: Math.ceil(FRAMES / n) }, (_, i) => i * n)))].slice(1);
    await Promise.all(Array.from({ length: PARALLEL }, async () => { while (queue.length) await load(queue.shift()); }));
    section.dataset.ready = frames.filter(Boolean).length;
  });
}
