// Beranda: pizza interaktif, menu dengan filter diet, dan daftar prinsip desain.
import { ING, DIET, MENU, PRINCIPLES } from './data.js';
import { icon, person } from './art.js';
import { heatOf, dietBreak, items } from './rules.js';
import { snd } from './sound.js';
import { begin } from './game.js';
import { $, btn, money, hotIcons, people, photo } from './ui.js';

const ui = { heroL: 2, heroR: 0, filter: [] };
const build = m => ({ sauce: m.sauce, cheese: m.cheese, tops: m.tops.map((id, s) => ({ id, s })) });
const facts = m => { const h = build(m); return { heat: heatOf(h), tags: ['vegan', 'vegetarian', 'halal', 'nonut'].filter(d => !dietBreak(h, d).length) }; };
function hero() {
  const a = MENU[ui.heroL], b = MENU[ui.heroR];
  // Semua foto punya posisi pizza yang sama, jadi dua menu bisa digabung menjadi satu pizza.
  const real = a.id === 'tempe' && b.id === 'rendang', bg = m => real ? `url(/photos/half-tempe-rendang.webp)` : `url(/photos/${m.photo}.webp),url(/photos/${m.photo}-small.webp)`;
  $('#heropizza').innerHTML = `<div class="photo duo" role="img" aria-label="Half ${a.n}, half ${b.n}"><i style="background-image:${bg(a)}"></i><i style="background-image:${bg(b)}"></i></div>`;
  $('#pickL').innerHTML = `<small>Left half</small><b>${a.n}</b>${icon('swap')}`; $('#pickR').innerHTML = `<small>Right half</small><b>${b.n}</b>${icon('swap')}`;
}
function menu() {
  const F = [...Object.entries(DIET).map(([k, d]) => [k, d.n, d.ic]), ['mild', '1 chili or less', 'chili']], id = document.activeElement?.id;
  $('#filters').innerHTML = F.map(([k, n, i]) => btn('filter', k, icon(ui.filter.includes(k) ? 'check' : i) + n, ui.filter.includes(k) ? 'on' : '', `aria-pressed="${ui.filter.includes(k)}"`)).join('');
  const L = MENU.filter(m => { const f = facts(m); return ui.filter.every(k => k === 'mild' ? f.heat <= 1 : f.tags.includes(k)); });
  $('#count').textContent = `${L.length} of ${MENU.length} pizzas`;
  $('#cards').innerHTML = L.map(m => { const f = facts(m), h = build(m), tag = f.tags.includes('vegan') ? ['vegan'] : f.tags.includes('vegetarian') ? ['vegetarian'] : f.tags.includes('halal') ? ['halal'] : [];
    return `<article>${photo(m)}<div><small>${m.from}</small><h3>${m.n}</h3><p>${m.d}</p><ul class="tags">${tag.map(t => `<li>${icon(DIET[t].ic, 17)}${DIET[t].n}</li>`).join('')}${[['pork', 'pork'], ['wine', 'rice wine'], ['nut', 'peanut']].filter(([k]) => items(h).some(i => ING[i][k])).map(([, t]) => `<li class="warn">Contains ${t}</li>`).join('')}<li>${f.heat ? hotIcons(f.heat) : ''}${f.heat ? 'Indonesian spicy' : 'Not spicy'}</li></ul><footer><strong>${money(m.price)}</strong>${btn('cook', m.id, 'Cook it')}</footer></div></article>`; }).join('') ||
    `<div class="none"><h3>No pizza matches all of these</h3><p>Remove a filter, or build your own in the kitchen.</p>${btn('filter-x', '', 'Clear filters')}</div>`;
  if (id) document.getElementById(id)?.focus({ preventScroll: true });
}

export const siteActions = {
  cook: v => { begin('solo', v); location.hash = '#play'; },
  hero: k => { const q = 'hero' + k, o = k === 'L' ? 'heroR' : 'heroL'; do ui[q] = (ui[q] + 1) % MENU.length; while (ui[q] === ui[o]); hero(); snd.pop(); },
  filter: v => { ui.filter = ui.filter.includes(v) ? ui.filter.filter(x => x !== v) : [...ui.filter, v]; menu(); }, 'filter-x': () => { ui.filter = []; menu(); }
};

export function drawSite() {
  $('#queue').innerHTML = [['Dimas', icon('moon', 24)], ['Mei-Ling', icon('nut', 24)], ['Lukas', icon('sprout', 24)], ['Yu-Chen', hotIcons(3)], ['Sari', icon('leaf', 24)], ['Arif', people(4)]].map(([n, b]) => `<div><span class="bub">${b}</span>${person(n, 'happy')}</div>`).join('');
  $('#rules').innerHTML = PRINCIPLES.map(p => `<li>${icon(p[0], 30)}<div><h3>${p[1]}</h3><p>${p[2]}</p></div></li>`).join('');
  document.querySelector(".ayu").innerHTML = person("Chef Ayu", "happy");
  hero(); menu();
}
