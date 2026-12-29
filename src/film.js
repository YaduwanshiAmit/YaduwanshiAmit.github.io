/**
 * film.js — "From lake to fuel": the page scrolls, the camera travels along the model.
 * 215 transparent stills on a <canvas>, neighbours blended while it moves, six stops evenly spaced (blender/plant.py).
 * Without JavaScript, or with reduced motion, the section stays a picture and a plain list.
 */
import SHIFT from './film-shift.json';      // how the picture moves from each frame to the next, from the Blender camera

const FRAMES = 215;
const W = 1600, H = 900;
const PARALLEL = 6;
const EASE = 8;
const BLEED = 1.022;      // drawn slightly over size on wide screens, so sliding a picture never bares an edge
// Narrow screens: which part of the frame to show at each stop [centre x, visible width, lift], as fractions
const CROP = [[.345, .54, 0], [.42, .52, 0], [.60, .50, 0], [.50, .86, 0], [.52, .76, 0], [.5, 1.02, .6]];
const DROP = [.8, .8, 1, .7, 1, .45];

// p after undoing m, both as canvas matrices [a, b, c, d, e, f]
function after(p, m) {
  const q = new DOMMatrix(p).multiply(new DOMMatrix(m).inverse());
  return [q.a, q.b, q.c, q.d, q.e, q.f];
}

export function initFilm(section) {
  if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  section.classList.add('live');
  const canvas = section.querySelector('[data-film-canvas]');
  const ctx = canvas.getContext('2d');
  const steps = [...section.querySelectorAll('.film__steps li')];
  const rail = [...section.querySelectorAll('.film__rail li')];
  const last = steps.length - 1;
  const dir = Math.min(innerWidth, innerHeight) < 700 ? 'plant-frames-s' : 'plant-frames';
  const frames = new Array(FRAMES).fill(null);
  let now = 0, step = 0, mix = 0, raf = 0, before = 0, started = false;

  const nearest = (i) => {
    for (let d = 0; d < FRAMES; d++) if (frames[i - d] || frames[i + d]) return frames[i - d] || frames[i + d];
    return null;
  };
  function draw() {
    const at = now * (FRAMES - 1), a = Math.min(FRAMES - 2, Math.floor(at)), part = at - a;
    const pair = frames[a] && frames[a + 1];
    // moving: both neighbours, weighted. At rest: one clean picture, so nothing stays doubled
    const blend = pair ? Math.round(part) + (part - Math.round(part)) * mix : 0;
    const img = pair ? frames[a] : nearest(Math.round(at));
    if (!img) return;
    const w = canvas.width, h = canvas.height;
    let s = Math.max(w / W, h / H) * BLEED, cx = .5, lift = 0;
    const c = now * last, i = Math.min(last - 1, Math.floor(c)), u = c - i;
    if (w / h < 1.25) {
      const [x, wide] = CROP[i].map((v, k) => v + (CROP[i + 1][k] - v) * u);
      cx = x;
      s = w / (W * wide);
      lift = CROP[i + 1][2] * Math.max(0, (u - .68) / .32) ** 2 * Math.max(0, h * .62 - H * s);      // only once the base is in view
    } else {      // short windows: sit lower, so the tall parts stay clear of the text
      const clash = 250 * w / canvas.clientWidth - (h - H * s * .73);
      lift = -H * s * (BLEED - 1) / 2 - Math.min(h * .16, Math.max(0, clash)) * (DROP[i] + (DROP[i + 1] - DROP[i]) * u);
    }
    const x = Math.min(Math.max(w / 2 - cx * W * s, Math.min(0, w - W * s)), Math.max(0, w - W * s));
    ctx.clearRect(0, 0, w, h);
    const y = h - H * s - lift;
    const put = (pic, alpha, m) => {
      if (alpha < .004) return;
      ctx.setTransform(s, 0, 0, s, x, y);
      ctx.transform(...m);
      ctx.globalAlpha = alpha;
      ctx.drawImage(pic, 0, 0, W, H);
    };
    // each picture is slid part of the way towards the other, so the two line up while they blend
    const m = SHIFT[a], one = [1, 0, 0, 1, 0, 0], way = m.map((v, k) => one[k] + (v - one[k]) * blend);
    put(img, 1 - blend, pair ? way : one);
    ctx.globalCompositeOperation = 'lighter';      // the two weights add up to a whole picture, edges included
    if (pair) put(frames[a + 1], blend, blend === 1 ? one : after(way, m));
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }
  function show(i) {
    if (i === step && rail[i].classList.contains('on')) return;
    step = i;
    steps.forEach((n, k) => n.classList.toggle('on', k === i));
    rail.forEach((n, k) => { n.classList.toggle('on', k === i); n.classList.toggle('done', k <= i); });
  }
  function tick(t) {
    const dt = Math.min(.1, Math.max(0, (t - before) / 1000));      // the first timestamp can predate wake()
    before = t;
    const run = section.offsetHeight - canvas.clientHeight;
    const top = section.getBoundingClientRect().top - parseFloat(getComputedStyle(canvas.parentElement).top);
    const goal = Math.min(1, Math.max(0, -top / run));
    now += (goal - now) * (1 - Math.exp(-EASE * dt));
    if (Math.abs(goal - now) < .0004) now = goal;
    mix += ((now === goal ? 0 : 1) - mix) * (1 - Math.exp(-(now === goal ? 9 : 20) * dt));
    if (now === goal && mix < .01) mix = 0;
    draw();
    show(Math.round(now * last));
    raf = now === goal && !mix ? 0 : requestAnimationFrame(tick);
  }
  const wake = () => { if (!raf) { before = performance.now(); raf = requestAnimationFrame(tick); } };

  async function load(i) {
    const img = new Image();
    img.src = `${import.meta.env.BASE_URL}${dir}/frame_${String(i + 1).padStart(4, '0')}.webp`;
    try { await img.decode(); frames[i] = img; if (!raf) draw(); } catch { console.warn('Film frame did not load:', img.src); }
  }
  async function start() {
    if (started) return;
    started = true;
    const queue = [...new Set([12, 4, 2, 1].flatMap((n) => Array.from({ length: Math.ceil(FRAMES / n) }, (_, i) => i * n)))];
    await Promise.all(Array.from({ length: PARALLEL }, async () => { while (queue.length) await load(queue.shift()); }));
    section.dataset.ready = frames.filter(Boolean).length;
  }

  new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio || 1, 2), b = canvas.getBoundingClientRect();
    canvas.width = Math.round(b.width * dpr);
    canvas.height = Math.round(b.height * dpr);
    ctx.imageSmoothingQuality = 'high';
    draw();
    wake();
  }).observe(canvas);
  addEventListener('scroll', wake, { passive: true });
  // the frames are only fetched as the section comes near, after the opening model has had its turn
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); start(); } }, { rootMargin: '120% 0px' }).observe(section);
}
