// Potongan HTML kecil yang dipakai di beranda dan di game.
import { ING, DIET } from './data.js';
import { icon } from './art.js';
import { heatOf, dietBreak, items } from './rules.js';

export const $ = s => document.querySelector(s);
export const btn = (a, v, html, cls = '', more = '') => `<button type="button" data-a="${a}" data-v="${v}" id="b-${a}-${String(v).replace(/\W/g, '-')}" class="${cls}" ${more}>${html}</button>`;
export const money = n => '$' + n.toFixed(2);
export const hotIcons = n => `<span class="hot" aria-hidden="true">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}">${icon('chili', 18)}</i>`).join('')}</span>`;
export const people = n => `<span class="ppl">${icon('person', 20).repeat(n)}</span>`;
export const starRow = n => `<span class="stars" role="img" aria-label="${n} of 5 stars">${[1, 2, 3, 4, 5].map(i => icon('star', 30).replace('class="ic"', `class="ic ${i <= n ? 'full' : ''}"`)).join('')}</span>`;
export const photo = (m, cls = '') => `<img class="photo ${cls}" src="/photos/${m.photo}-small.webp" width="440" height="440" alt="${m.n}" loading="lazy" decoding="async">`;

// Diet dan tingkat pedas dihitung dari bahan setiap menu, bukan ditulis manual.
const build = m => ({ sauce: m.sauce, cheese: m.cheese, tops: m.tops.map((id, s) => ({ id, s })) });
export const facts = m => { const h = build(m); return { heat: heatOf(h), tags: ['vegan', 'vegetarian', 'halal', 'nonut'].filter(d => !dietBreak(h, d).length) }; };
export function tagList(m) {
  const f = facts(m), h = build(m), diet = ['vegan', 'vegetarian', 'halal'].find(d => f.tags.includes(d));
  return `<ul class="tags">${diet ? `<li>${icon(DIET[diet].ic, 17)}${DIET[diet].n}</li>` : ''}${[['pork', 'pork'], ['wine', 'rice wine'], ['nut', 'peanut']].filter(([k]) => items(h).some(i => ING[i][k])).map(([, t]) => `<li class="warn">Contains ${t}</li>`).join('')}<li>${f.heat ? hotIcons(f.heat) : ''}${f.heat ? 'Indonesian spicy' : 'Not spicy'}</li></ul>`;
}
