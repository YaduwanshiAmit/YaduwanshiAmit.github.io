import { initHero } from './hero.js';
import { initFilm } from './film.js';
import { initViewer } from './viewer.js';

initHero(document.querySelector('[data-hero]'));
initFilm(document.querySelector('[data-film]'));
initViewer(document.querySelector('[data-viewer]'));

// each block settles into place once, the first time it is reached (see "motion" in style.css)
const reveal = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
}, { rootMargin: '99999px 0px -12% 0px' });     // the tall top margin counts blocks a jump has skipped as reached
document.querySelectorAll('[data-reveal]').forEach((n) => reveal.observe(n));
document.documentElement.classList.add('motion');

// a line under the bar slides to the section being read
const nav = document.querySelector('.bar nav');
const mark = nav.appendChild(document.createElement('i'));
const links = new Map([...nav.querySelectorAll('a')].map((a) => [a.hash.slice(1), a]));
let current = null;
const place = () => {
  nav.classList.toggle('on', !!current);
  if (current) mark.style.transform = `translateX(${current.offsetLeft}px) scaleX(${current.offsetWidth})`;
};
const go = (id) => {
  current?.removeAttribute('aria-current');
  current = links.get(id);
  current?.setAttribute('aria-current', 'true');
  place();
};
const seen = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) go(['about', 'system'].includes(e.target.id) ? 'work' : e.target.id);
}, { rootMargin: '-45% 0px -54% 0px' });
document.querySelectorAll('main > section').forEach((s) => seen.observe(s));
// the footer is too short to reach mid-screen: it counts once most of it shows
new IntersectionObserver(([e]) => {
  if (e.isIntersecting) go('contact');
  else if (current === links.get('contact')) go('fieldwork');
}, { threshold: .8 }).observe(document.querySelector('footer'));
addEventListener('resize', place);
document.fonts?.ready.then(place);
