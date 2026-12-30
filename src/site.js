// Beranda: menu dengan filter diet, dan daftar prinsip desain.
import { DIET, MENU, PRINCIPLES } from './data.js';
import { icon, person } from './art.js';
import { begin } from './game.js';
import { $, btn, money, hotIcons, people, photo, facts, tagList } from './ui.js';

const ui = { filter: [] };
function menu() {
  const F = [...Object.entries(DIET).map(([k, d]) => [k, d.n, d.ic]), ['mild', '1 chili or less', 'chili']], id = document.activeElement?.id;
  $('#filters').innerHTML = F.map(([k, n, i]) => btn('filter', k, icon(ui.filter.includes(k) ? 'check' : i) + n, ui.filter.includes(k) ? 'on' : '', `aria-pressed="${ui.filter.includes(k)}"`)).join('');
  const L = MENU.filter(m => { const f = facts(m); return ui.filter.every(k => k === 'mild' ? f.heat <= 1 : f.tags.includes(k)); });
  $('#count').textContent = `${L.length} of ${MENU.length} pizzas`;
  $('#cards').innerHTML = L.map(m => `<article>${photo(m)}<div><small>${m.from}</small><h3>${m.n}</h3><p>${m.d}</p>${tagList(m)}<footer><strong>${money(m.price)}</strong>${btn('cook', m.id, 'Cook it')}</footer></div></article>`).join('') ||
    `<div class="none"><h3>No pizza matches all of these</h3><p>Remove a filter, or build your own in the kitchen.</p>${btn('filter-x', '', 'Clear filters')}</div>`;
  if (id) document.getElementById(id)?.focus({ preventScroll: true });
}

export const siteActions = {
  cook: v => { begin('solo', v); location.hash = '#play'; },
  filter: v => { ui.filter = ui.filter.includes(v) ? ui.filter.filter(x => x !== v) : [...ui.filter, v]; menu(); }, 'filter-x': () => { ui.filter = []; menu(); }
};

export function drawSite() {
  $('#queue').innerHTML = [['Dimas', icon('moon', 24)], ['Mei-Ling', icon('nut', 24)], ['Lukas', icon('sprout', 24)], ['Yu-Chen', hotIcons(3)], ['Sari', icon('leaf', 24)], ['Arif', people(4)]].map(([n, b]) => `<div><span class="bub">${b}</span>${person(n, 'happy')}</div>`).join('');
  $('#rules').innerHTML = PRINCIPLES.map(p => `<li>${icon(p[0], 30)}<div><h3>${p[1]}</h3><p>${p[2]}</p></div></li>`).join('');
  document.querySelector(".ayu").innerHTML = person("Chef Ayu", "happy");
  menu();
}
