/**
 * film.js — "From lake to fuel": the page scrolls, the camera travels along the model.
 * 108 transparent stills on a <canvas>, six stops evenly spaced (blender/plant.py).
 * Without JavaScript, or with reduced motion, the section stays a picture and a plain list.
 */
const FRAMES = 108;
const W = 1600, H = 900;
const PARALLEL = 6;
const EASE = 8;
// Narrow screens: which part of the frame to show at each stop [centre x, visible width, lift], as fractions
const CROP = [[.345, .54, 0], [.42, .52, 0], [.60, .50, 0], [.50, .86, 0], [.52, .76, 0], [.5, 1.02, .6]];
const DROP = [.8, .8, 1, .7, 1, .45];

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
  let now = 0, step = 0, raf = 0, before = 0, started = false;

  const nearest = (i) => {
    for (let d = 0; d < FRAMES; d++) if (frames[i - d] || frames[i + d]) return frames[i - d] || frames[i + d];
    return null;
  };
  function draw() {
    const img = nearest(Math.round(now * (FRAMES - 1)));
    if (!img) return;
    const w = canvas.width, h = canvas.height;
    let s = Math.max(w / W, h / H), cx = .5, lift = 0;
    const c = now * last, i = Math.min(last - 1, Math.floor(c)), u = c - i;
    if (w / h < 1.25) {
      const [x, wide] = CROP[i].map((v, k) => v + (CROP[i + 1][k] - v) * u);
      cx = x;
      s = w / (W * wide);
      lift = CROP[i + 1][2] * Math.max(0, (u - .68) / .32) ** 2 * Math.max(0, h * .62 - H * s);      // only once the base is in view
    } else {      // short windows: sit lower, so the tall parts stay clear of the text
      const clash = 250 * w / canvas.clientWidth - (h - H * s * .73);
      lift = -Math.min(h * .16, Math.max(0, clash)) * (DROP[i] + (DROP[i + 1] - DROP[i]) * u);
    }
    const x = Math.min(Math.max(w / 2 - cx * W * s, Math.min(0, w - W * s)), Math.max(0, w - W * s));
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, x, h - H * s - lift, W * s, H * s);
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
    draw();
    show(Math.round(now * last));
    raf = now === goal ? 0 : requestAnimationFrame(tick);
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
