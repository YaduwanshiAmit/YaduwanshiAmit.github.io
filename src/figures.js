/** figures.js — line drawings for the work section, as inline SVG. `.draw` strokes are drawn when they scroll into view. */
import { hauzKhas, bhimtal, bhagwanpur } from './lakes.js';

const line = (d, c = '') => `<path class="draw ${c}" pathLength="1" d="${d}"/>`;
const text = (x, y, t, a = 'start', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`;
const svg = (w, h, label, inner, y = 0) => `<svg class="fig" viewBox="0 ${y} ${w} ${h}" role="img" aria-label="${label}">${inner}</svg>`;

// how a floating chamber reads a flux: gas collects, concentration climbs, the slope is the flux
const bubbles = [[74, 0], [98, 1.6], [124, 3.1], [86, 4.4], [140, 5.6], [112, 2.4]]
  .map(([x, t]) => `<circle class="rise" cx="${x}" cy="292" r="3.2" style="animation-delay:-${t}s"/>`).join('');
const dots = [[272, 236], [300, 219], [328, 207], [356, 187], [384, 173], [412, 154]]
  .map(([x, y], i) => `<circle class="pop" cx="${x}" cy="${y}" r="4" style="transition-delay:${.5 + i * .16}s"/>`).join('');
export const chamber = svg(480, 288, 'Schematic: gas collects under a floating chamber and its concentration rises with time. The slope gives the flux.', `
  ${bubbles}
  ${line('M12 170H48M168 170H204', 'water')}${line('M12 300C50 292 80 306 116 300S180 294 204 300')}
  ${line('M58 170V92Q58 78 72 78H144Q158 78 158 92V170')}${line('M40 160H58V180H40ZM158 160H176V180H158Z')}
  ${line('M252 78V262H440')}${line('M260 243L436 140', 'water')}${dots}
  ${text(108, 62, 'chamber', 'middle')}${text(108, 326, 'sediment', 'middle')}
  ${text(252, 62, 'gas inside')}${text(440, 284, 'time', 'end')}${text(440, 226, 'slope = flux', 'end', 'strong')}`, 46);

export const lakes = svg(480, 500, 'Outlines of Bhimtal Lake, Hauz Khas Lake and Bhagwanpur Pond at the same scale, north up', `
  <g transform="translate(4 8)">${line(bhimtal, 'lake')}</g>
  <g transform="translate(334 40)">${line(hauzKhas, 'lake')}</g>
  <g transform="translate(362 226)">${line(bhagwanpur, 'lake')}</g>
  ${text(390, 156, 'Hauz Khas Lake', 'middle', 'strong')}${text(390, 174, 'New Delhi', 'middle')}
  ${text(390, 300, 'Bhagwanpur Pond', 'middle', 'strong')}${text(390, 318, 'Roorkee', 'middle')}
  ${text(20, 440, 'Bhimtal Lake', 'start', 'strong')}${text(20, 458, 'Nainital', 'start')}
  ${line('M316 440V448H466V440')}${text(391, 470, '500 m', 'middle')}`);

const box = (x, y, t, sub) => `${line(`M${x - 58} ${y - 26}H${x + 58}V${y + 26}H${x - 58}Z`)}${text(x, y + (sub ? -2 : 5), t, 'middle', 'strong')}${sub ? text(x, y + 16, sub, 'middle') : ''}`;
const pipes = ['M126 66H182', 'M298 66H354', 'M412 92V150H240V206', 'M354 232H298', 'M182 232H126'];
export const plant = svg(480, 226, 'Process: lake algae are harvested and digested; the biogas meets hydrogen from an electrolyser and becomes methane', `
  ${pipes.map((d) => line(d, 'water')).join('')}
  ${pipes.map((d, i) => `<circle class="flow" r="3.4" style="offset-path:path('${d}');animation-delay:${i * .5}s"/>`).join('')}
  ${box(68, 66, 'Lake algae')}${box(240, 66, 'Harvest')}${box(412, 66, 'Digester')}
  ${box(68, 232, 'Methane', 'to the grid')}${box(240, 232, 'Methanation')}${box(412, 232, 'Electrolyser', 'power in')}
  ${text(326, 141, 'biogas', 'middle')}${text(326, 222, 'H₂', 'middle')}`, 36);
