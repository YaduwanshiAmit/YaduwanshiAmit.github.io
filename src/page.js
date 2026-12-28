/** page.js — turns content.js into plain HTML. Runs at build time (vite.config.js). */
import { site, person, hero, film, work, about, publications, submitted, patent, talks, service, fieldwork } from './content.js';
import * as figures from './figures.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const out = (href, text) => `<a href="${esc(href)}" target="_blank" rel="noopener">${text}</a>`;
const me = (authors) => esc(authors).replace(/\bSingh\b/, '<b>Singh</b>');
const doi = (d) => out(`https://doi.org/${d}`, esc(d));
const img = (p, alt) => `<img src="${esc(p.src)}" width="${p.w}" height="${p.h}" alt="${esc(alt)}" loading="lazy" decoding="async" />`;
// opens in the viewer (src/viewer.js); without JavaScript it is a plain link to the photo
const zoom = (p, alt) => `<a class="zoom" href="${esc(p.src.slice(1))}" data-zoom>${img(p, alt)}</a>`;
const arrow = '<span class="arrow" aria-hidden="true">↗</span>';
const more = (links) => links.length ? `<p class="links">${links.map(([t, u]) => out(u, `${esc(t)} ${arrow}`)).join('')}</p>` : '';

export const head = `
  <title>${esc(site.title)}</title>
  <meta name="description" content="${esc(site.description)}" />
  <meta property="og:title" content="${esc(site.title)}" />
  <meta property="og:description" content="${esc(site.description)}" />`;

export const body = `
<a class="skip" href="#main">Skip to content</a>
<header class="bar">
  <a class="bar__name" href="#top">${esc(person.name)}</a>
  <nav aria-label="Primary">
    <a href="#work">Work</a><a href="#publications">Publications</a><a href="#teaching">Teaching</a><a href="#fieldwork">Fieldwork</a><a href="#contact">Contact</a>
  </nav>
</header>

<main id="main">
  <section class="hero" id="top" data-hero>
    <div class="hero__stage">
      <canvas class="hero__canvas" data-hero-canvas role="img" aria-label="${esc(hero.caption[1])}"></canvas>
      <div class="hero__text">
        <p class="meta">${esc(person.role)}, ${esc(person.institute)}</p>
        <h1>${esc(hero.headline)}</h1>
        <p class="hero__lede">${esc(hero.lede)}</p>
      </div>
      <div class="hero__art" data-hero-art><noscript><img src="/hero-frames/frame_0001.webp" alt="${esc(hero.caption[1])}" /></noscript></div>
      <p class="hero__caption meta"><b>${esc(hero.caption[0])}</b> ${esc(hero.caption[1])}</p>
    </div>
  </section>

  <section class="film" id="system" data-film aria-label="${esc(film.title)}">
    <div class="film__stage">
      <canvas class="film__canvas" data-film-canvas role="img" aria-label="${esc(film.caption[1])}"></canvas>
      <img class="film__still" src="/images/plant-model.webp" width="1600" height="900" alt="${esc(film.caption[1])}" loading="lazy" decoding="async" />
      <div class="film__head"><h2 class="film__title">${esc(film.title)}</h2><p class="film__caption meta"><b>${esc(film.caption[0])}</b> ${esc(film.caption[1])}</p></div>
      <ol class="film__steps">
        ${film.steps.map((t, i) => `<li${i ? '' : ' class="on"'}><p class="meta">${i + 1} / ${film.steps.length}&ensp;${esc(t.name)}</p><h3>${esc(t.title)}</h3><p>${esc(t.body)}</p>${t.result ? `<p class="result"><b>${esc(t.result[0])}</b><span>${esc(t.result[1])}</span></p>` : ''}</li>`).join('')}
      </ol>
      <ol class="film__rail meta" aria-hidden="true">${film.steps.map((t) => `<li>${esc(t.name)}</li>`).join('')}</ol>
    </div>
  </section>

  <section class="section" id="work">
    <h2>Selected work</h2>
    <ol class="work">
      ${work.map((w) => `<li class="work__row${w.photo && w.figure ? ' wide' : ''}">
        <div class="work__text" data-reveal>
          <p class="meta">${w.meta.map(esc).join('<br />')}</p>
          <h3>${esc(w.title)}</h3>
          <p>${esc(w.body)}</p>
          ${w.result ? `<p class="result"><b>${esc(w.result[0])}</b><span>${esc(w.result[1])}</span></p>` : ''}
          ${more(w.links)}
        </div>
        <figure class="work__fig" data-reveal>
          ${w.photo && w.figure ? '<div class="duo">' : ''}${w.photo ? zoom(w.photo, w.caption) : ''}${w.model ? `<div class="model">${img(w.model, w.model.alt)}${w.model.labels.map(([x, y, a, b]) => `<p class="meta" style="left:${x}%;top:${y}%"><b>${esc(a)}</b>${b ? `<br />${esc(b)}` : ''}</p>`).join('')}</div>` : ''}${w.figure ? figures[w.figure] : ''}${w.photo && w.figure ? '</div>' : ''}
          <figcaption class="meta">${esc(w.caption)}${w.credit ? ` ${out(w.credit[1], esc(w.credit[0]))}` : ''}</figcaption>
        </figure>
      </li>`).join('')}
    </ol>
  </section>

  <section class="section about" id="about">
    <h2>About</h2>
    <figure class="about__photo" data-reveal>${img(about.photo, about.photo.alt)}</figure>
    <div class="about__text" data-reveal>
      ${about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
      <dl class="facts">${about.facts.map(([k, v]) => `<div><dt class="meta">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    </div>
  </section>

  <section class="section" id="publications">
    <h2>Publications</h2>
    <ol class="index">
      ${publications.map((p) => `<li data-reveal>
        <span class="meta">${p.year}</span>
        <div><h3>${out(`https://doi.org/${p.doi}`, `${esc(p.title)} ${arrow}`)}</h3><p>${me(p.authors)}</p></div>
        <p class="index__venue">${esc(p.venue)}<br /><span class="meta">${doi(p.doi)}</span></p>
      </li>`).join('')}
    </ol>
    <h2 class="sub">Submitted</h2>
    <ol class="index">
      ${submitted.map((p) => `<li data-reveal>
        <span class="meta">2026</span>
        <div><h3>${esc(p.title)}</h3><p>${me(p.authors)}</p></div>
        <p class="index__venue">Submitted</p>
      </li>`).join('')}
    </ol>
    <h2 class="sub">Patent</h2>
    <ol class="index"><li data-reveal>
      <span class="meta">2026</span>
      <div><h3>${esc(patent.title)}</h3><p>${me(patent.authors)}</p></div>
      <p class="index__venue">${esc(patent.status)}</p>
    </li></ol>
    <h2 class="sub">Selected talks and posters</h2>
    <ol class="index">
      ${talks.map((t) => `<li data-reveal>
        <span class="meta">${esc(t.kind)}</span>
        <div><h3>${t.doi || t.link ? out(t.doi ? `https://doi.org/${t.doi}` : t.link[1], `${esc(t.title)} ${arrow}`) : esc(t.title)}</h3></div>
        <p class="index__venue">${esc(t.where)}${t.doi ? `<br /><span class="meta">${doi(t.doi)}</span>` : ''}${t.link ? `<br /><span class="meta">${out(t.link[1], esc(t.link[0]))}</span>` : ''}</p>
      </li>`).join('')}
    </ol>
  </section>

  <section class="section" id="teaching">
    <h2>Teaching and service</h2>
    <ol class="index">
      ${service.map((t) => `<li data-reveal>
        <span class="meta">${esc(t.kind)}</span>
        <div><h3>${esc(t.title)}</h3><p>${esc(t.note)}</p></div>
        <p class="index__venue">${esc(t.where)}</p>
      </li>`).join('')}
    </ol>
  </section>

  <section class="section" id="fieldwork">
    <h2>Fieldwork and travel</h2>
    <div class="plates">
      ${fieldwork.map((row) => `<div class="plates__row">${row.map((f) => `<figure style="--ratio:${(f.w / f.h).toFixed(4)}" data-reveal>
        ${zoom(f, `${f.text} ${f.place}`)}
        <figcaption><span class="meta">${esc([f.place, f.date].filter(Boolean).join(', '))}</span>${esc(f.text)}</figcaption>
      </figure>`).join('')}</div>`).join('')}
    </div>
  </section>
</main>

<footer class="section contact" id="contact">
  <h2>Contact</h2>
  <p class="contact__mail"><a href="mailto:${esc(person.email)}">${esc(person.email)}</a></p>
  <p>${esc(person.department)}<br />${esc(person.institute)}<br />Roorkee 247667, India</p>
  <ul>${person.links.map(([t, u]) => `<li>${out(u, esc(t))}</li>`).join('')}</ul>
</footer>

<dialog class="viewer" data-viewer aria-label="Photo">
  <img alt="" />
  <div class="viewer__bar"><p></p>
    <button type="button" data-step="-1" aria-label="Previous photo">←</button><button type="button" data-step="1" aria-label="Next photo">→</button><button type="button" data-close>Close</button></div>
</dialog>`;
