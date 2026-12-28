// Inti game: status permainan, aksi pemain, dan tampilan tiap langkah.
import { ING, TABS, DIET, SIZE, BAKE, MENU, ORDERS, FOLK_NEED } from './data.js';
import { icon, ingIcon, pizza, bakeLook, person, ovenArt } from './art.js';
import { split, items, heatOf, wetOf, chilies, hotText, judge } from './rules.js';
import { snd, isMuted, toggleMute } from './sound.js';
import { mem } from './storage.js';
import { $, btn, money, hotIcons, people, starRow, photo } from './ui.js';

// ================= STATE =================
const empty = () => ({ sauce: null, cheese: null, tops: [] });
let S = { step: 'start' };          // semua status game yang sedang berjalan
let fresh = null, note = null, noteT = 0, ask = null, last = 0;
const calm = () => S.mode !== 'rush';
const order = () => S.solo ? soloOrder(S.solo) : ORDERS.find(o => o.id === S.queue[S.i]);
const soloOrder = id => { const m = MENU.find(x => x.id === id); return { id, who: 'Chef Ayu', p: 2, bake: 'golden', all: [], recipe: 1, W: { must: [m.sauce, m.cheese, ...m.tops] }, say: `Let's practise ${m.n}. Follow the recipe on the ticket and I will watch your oven.` }; };
const limitOf = o => split(o) ? 100 : 70;

// Alasan sebuah bahan tidak bisa dipakai sekarang, atau null.
function blocked(id, side) {
  const i = ING[id]; if (i.kind !== 'top') return null;
  const hs = side === 'W' ? [S.L, S.R] : [S[side]], add = hs.filter(h => !h.tops.some(t => t.id === id));
  if (!add.length) return null;
  if (i.wet && add.some(h => wetOf(h) >= 3)) return 'Max 3 wet toppings. Remove one first.';
  if (add.some(h => h.tops.length >= 6)) return 'Max 6 toppings per half. Remove one first.';
  return null;
}
const isOn = (id, side) => (side === 'W' ? [S.L, S.R] : [S[side]]).every(h => items(h).includes(id));

// ================= ACTIONS =================
export function begin(mode, solo) {
  const q = [0, 1, 2, 3, 4].map(l => { const c = ORDERS.filter(o => o.lv === l), seen = mem.get('seen', []); const f = c.filter(o => !seen.includes(o.id)); const p = f.length ? f : c; return p[Math.random() * p.length | 0].id; });
  S = { mode, solo: solo || null, queue: solo ? [solo] : q, i: 0, log: [] };
  if (!solo) mem.set('seen', q);
  nextOrder();
}
function nextOrder() {
  Object.assign(S, { step: 'size', size: null, L: empty(), R: empty(), tab: 'Sauce', heat: null, hist: [], paused: false, side: split(order()) ? 'L' : 'W', left: limitOf(order()) });
  note = ask = fresh = null; draw(); window.scrollTo(0, 0);
}
function tell(t, acts) { note = { t, acts }; clearTimeout(noteT); if (!acts) noteT = setTimeout(() => { note = null; draw(); }, 3600); }
function put(id, side, force) {
  const i = ING[id], sides = side === 'W' ? ['L', 'R'] : [side], on = isOn(id, side), why = blocked(id, side);
  note = null; fresh = null;
  if (why) { snd.no(); tell(why); return draw(); }
  // Bantuan dapur: mencegah salah diet sebelum terjadi (hanya mode Relaxed).
  if (!on && !force && calm() && !S.solo) {
    const o = order(), bad = [...o.all.map(d => [d, 'W']), ...sides.flatMap(s => ((split(o) ? o[s] : o.W).diet || []).map(d => [d, s]))].find(([d]) => DIET[d].bad(i));
    if (bad) {
      const other = side === 'L' ? 'R' : side === 'R' ? 'L' : null, okThere = other && split(o) && ![...o.all, ...(o[other].diet || [])].some(d => DIET[d].bad(i));
      snd.no();
      const where = bad[1] === 'W' || !split(o) ? 'This pizza' : bad[1] === 'L' ? 'The left half' : 'The right half';
      tell(`${where} must be ${bad[0] === 'nonut' ? 'free of peanut' : bad[0]}. ${i.n} does not fit.`, okThere ? [['put-other', `Put it on the ${other === 'L' ? 'left' : 'right'} half`, id + ':' + other], ['note-x', 'Leave it out']] : [['note-x', 'Leave it out']]);
      return draw();
    }
  }
  S.hist.push(JSON.stringify([S.L, S.R])); if (S.hist.length > 40) S.hist.shift();
  for (const k of sides) {
    const h = S[k];
    if (i.kind !== 'top') h[i.kind] = on ? null : id;
    else if (on) h.tops = h.tops.filter(t => t.id !== id);
    else if (!h.tops.some(t => t.id === id)) { let s = 0; while (h.tops.some(t => t.s === s)) s++; h.tops.push({ id, s }); }
  }
  if (!on) fresh = id;
  on ? snd.off() : snd.pop(); draw(); fresh = null;
}
function toOven(sure) {
  const o = order(), bare = ['L', 'R'].filter(k => !S[k].sauce);
  if (bare.length) { S.tab = 'Sauce'; if (bare.length === 1) S.side = bare[0]; snd.no(); tell(bare.length === 2 ? 'No sauce yet. Pick one to start.' : `The ${bare[0] === 'L' ? 'left' : 'right'} half has no sauce yet.`); return draw(); }
  const miss = judge(o, S).filter(r => !r.ok), n = miss.length;
  const plain = ['L', 'R'].some(k => !S[k].tops.length);
  if (!sure && (calm() ? n : plain)) { ask = calm() ? { t: `${n} ${n > 1 ? 'things do' : 'thing does'} not match the ticket yet`, d: miss.map(r => ({ L: 'Left half: ', R: 'Right half: ' }[r.at] || '') + r.t) } : { t: 'One half has no toppings', d: ['The oven cannot be undone.'] }; return draw(); }
  ask = note = null; S.step = 'bake'; S.heat = 0; snd.go(); draw(); window.scrollTo(0, 0);
}
function takeOut() {
  if (S.step !== 'bake') return;
  const o = order(), rows = judge(o, S), tot = rows.reduce((a, r) => a + r.w, 0), got = rows.reduce((a, r) => a + (r.ok ? r.w : 0), 0), sat = got / tot;
  const stars = sat === 1 ? 5 : Math.max(1, Math.min(4, Math.round(sat * 5))), pay = +(SIZE[S.size].price * sat * sat).toFixed(2);
  const tip = sat < 1 ? 0 : S.mode === 'rush' ? +(5 * Math.max(0, S.left) / limitOf(o)).toFixed(2) : 2;
  S.res = { rows, stars, pay, tip, bad: rows.some(r => r.diet && !r.ok) };
  S.log.push({ who: o.who, stars, pay: pay + tip });
  S.step = 'result'; stars === 5 ? snd.win() : snd.meh(); draw(); window.scrollTo(0, 0);
}
function finish() {
  const sum = S.log.reduce((a, l) => a + l.pay, 0), key = 'best-' + S.mode, old = mem.get(key, 0);
  S.sum = +sum.toFixed(2); S.old = old; S.record = sum > old; if (S.record) mem.set(key, S.sum);
  S.step = 'end'; draw(); window.scrollTo(0, 0);
}
export const gameActions = {
  mode: v => begin(v), size: v => { S.size = v; snd.pop(); draw(); }, 'size-ok': () => { if (S.size) { S.step = 'build'; draw(); window.scrollTo(0, 0); } },
  'size-back': () => { S.step = 'size'; note = null; draw(); }, tab: v => { S.tab = v; draw(); }, side: v => { S.side = v; note = null; draw(); }, ing: v => put(v, S.side),
  'put-other': v => { const [id, k] = v.split(':'); S.side = k; put(id, k, true); }, 'note-x': () => { note = null; draw(); },
  undo: () => { if (S.hist.length) { [S.L, S.R] = JSON.parse(S.hist.pop()); note = null; snd.off(); draw(); } },
  oven: () => toOven(), 'oven-sure': () => toOven(true), 'ask-x': () => { ask = null; draw(); }, out: takeOut,
  next: () => { S.i++; S.solo ? leave('#menu') : S.i < S.queue.length ? nextOrder() : finish(); }, retry: () => begin('solo', S.solo), again: () => { S = { step: 'start' }; draw(); },
  pause: () => { S.paused = !S.paused; draw(); }, mute: () => { toggleMute(); snd.pop(); draw(); },
  leave: () => { if (['size', 'build', 'bake'].includes(S.step)) { S.paused = true; ask = { leave: 1, t: 'Leave the kitchen?', d: [S.solo ? 'This practice pizza will be lost.' : 'This shift and its earnings will be lost.'] }; draw(); } else leave(); },
  'leave-ok': () => leave(), 'stay': () => { ask = null; S.paused = false; draw(); }
};
function leave(h = '#home') { S = { step: 'start' }; ask = note = null; location.hash = h; }

// ================= DRAWING =================
const pizzaNow = o => pizza({ L: S.L, R: S.R }, { heat: S.step === 'bake' ? 0 : S.heat ?? 0, fresh, split: split(o) && S.step === 'build' });

function ticket(o) {
  const live = calm() && S.step === 'build', J = live ? judge(o, S) : [];
  const li = (at, key, html) => { const r = J.find(x => x.at === at && x.key === key); return `<li class="${r?.ok ? 'done' : ''}">${html}${r?.ok ? icon('check', 18) + '<span class="sr">done</span>' : ''}</li>`; };
  const part = (k, title) => { const q = o[k]; return `<div class="part ${S.step === 'build' && S.side === k ? 'cur' : ''}">${o.recipe ? photo(MENU.find(m => m.id === o.id), 'mini') : ''}<h3>${title}</h3><ul>` +
    q.must.map(m => li(k, m, ingIcon(m, 28) + ING[m].n)).join('') + (q.diet || []).map(d => li(k, d, icon(DIET[d].ic) + DIET[d].n)).join('') + (q.hot ? li(k, 'hot', icon('chili') + hotText(q.hot)) : '') + '</ul></div>'; };
  return `<div class="ticket"><ul class="top">${li('pizza', 'size', people(o.p) + `<span>${o.p} ${o.p === 1 ? 'person' : 'people'}</span>`)}${o.all.map(d => li('pizza', d, icon(DIET[d].ic) + DIET[d].n)).join('')}<li>${icon('flame')}${BAKE[o.bake][2]}</li></ul>` +
    `<div class="parts">${split(o) ? part('L', 'Left half') + part('R', 'Right half') : part('W', o.recipe ? 'Recipe' : 'Whole pizza')}</div></div>`;
}
const moodNow = () => S.mode === 'rush' && S.left / limitOf(order()) < .3 ? 'wait' : 'ok';
const guest = o => `<section class="guest" aria-label="Customer order"><div class="window"><div class="awning"></div><div id="face">${person(o.who, moodNow())}</div></div><blockquote><b>${o.who}</b><p>${o.say}</p>${S.mode === 'rush' ? `<div class="patience"><span>${icon('clock', 18)}Patience</span><div class="bar"><i id="pat"></i></div></div>` : ''}</blockquote>${ticket(o)}</section>`;
const steps = () => { const n = ['size', 'build', 'bake', 'result'].indexOf(S.step); return `<ol class="steps">${['Size', 'Build', 'Bake', 'Serve'].map((t, i) => `<li class="${i < n ? 'done' : i === n ? 'now' : ''}" ${i === n ? 'aria-current="step"' : ''}><i>${i < n ? icon('check', 16) : ''}</i>${t}</li>`).join('')}</ol>`; };

const VIEW = {
  start: () => `<div class="start"><div class="lineup">${['Sari', 'Yu-Chen', 'Tom', 'Priya'].map(n => person(n, 'happy')).join('')}</div><div class="card"><h2 tabindex="-1">Your shift starts now</h2><p>Five customers, five tickets. Pick a size, build the pizza, and pull it from the oven at the right moment.</p>` +
    `<div class="modes">${btn('mode', 'calm', `<b>Relaxed</b><span>No clock. The kitchen helper warns you about diet mistakes.</span><em>${mem.get('best-calm', 0) ? 'Best ' + money(mem.get('best-calm', 0)) : 'Good for a first try'}</em>`)}${btn('mode', 'rush', `<b>Rush hour</b><span>Customers lose patience and nobody checks your work. Faster means bigger tips.</span><em>${mem.get('best-rush', 0) ? 'Best ' + money(mem.get('best-rush', 0)) : 'No best shift yet'}</em>`)}</div></div></div>`,

  size: o => guest(o) + `<section class="work sizes"><h2 tabindex="-1">Which size feeds this table?</h2><div class="sizegrid">${Object.entries(SIZE).map(([k, z]) => btn('size', k, `<svg viewBox="-100 -100 200 200" aria-hidden="true"><circle r="${z.r}" fill="#E2A047" stroke="#171717" stroke-width="3"/><circle r="${z.r - 11}" fill="#F6DDA9"/>${[...Array(z.slices / 2)].map((_, i) => `<path d="M${-z.r + 11} 0H${z.r - 11}" transform="rotate(${i * 360 / z.slices})" stroke="#C99A5B" stroke-width="2.5" stroke-dasharray="5 5"/>`).join('')}</svg><span><b>${z.n}</b>${people(z.max)}<span>${FOLK_NEED[k]}, ${z.slices} slices</span></span><strong>${money(z.price)}</strong>`, S.size === k ? 'on' : '', `aria-pressed="${S.size === k}"`)).join('')}</div></section>` +
    `<div class="act">${btn('size-ok', '', S.size ? 'Next: build the pizza' : 'Choose a size first', 'main', S.size ? '' : 'disabled')}</div>`,

  build: o => {
    const seg = [['L', 'Left half'], ['W', 'Whole'], ['R', 'Right half']];
    const hs = S.side === 'W' ? [S.L, S.R] : [S[S.side]], wet = Math.max(...hs.map(wetOf));
    return guest(o) + `<section class="work board"><div class="peel"><div class="slab"></div>${pizzaNow(o)}${['L', 'R'].map(k => `<button type="button" class="hit ${k} ${S.side === k ? 'on' : ''}" data-a="side" data-v="${k}" id="hit-${k}" aria-label="Work on the ${k === 'L' ? 'left' : 'right'} half"></button>`).join('')}</div>` +
      `<div class="gauges">${['L', 'R'].map(k => `<div><span>${k === 'L' ? 'Left' : 'Right'} spice</span>${hotIcons(heatOf(S[k]))}<span class="sr">${heatOf(S[k])} of 3</span></div>`).join('')}</div>` +
      `<div class="seg" role="group" aria-label="Where toppings go">${seg.map(([k, t]) => btn('side', k, t, S.side === k ? 'on' : '', `aria-pressed="${S.side === k}"`)).join('')}</div></section>` +
      `<section class="tray" aria-label="Ingredients"><div class="tabs" role="group" aria-label="Ingredient groups">${TABS.map(t => { const n = Object.keys(ING).filter(i => ING[i].tab === t && hs.some(h => items(h).includes(i))).length; return btn('tab', t, t + (n ? `<i>${n}</i>` : ''), S.tab === t ? 'on' : '', `aria-pressed="${S.tab === t}"`); }).join('')}</div>` +
      `<div class="tiles">${Object.entries(ING).filter(([, i]) => i.tab === S.tab).map(([id, i]) => { const b = blocked(id, S.side), on = isOn(id, S.side); return btn('ing', id, `${ingIcon(id, 50)}<span>${i.n}</span>${i.hot ? `<em aria-label="${chilies(i.hot)}">${icon('chili', 15).repeat(i.hot)}</em>` : i.tag ? `<em>${i.tag}</em>` : ''}${on ? `<u>${icon('check', 16)}</u>` : b ? `<u class="lk">${icon('lock', 14)}</u>` : ''}`, (on ? 'on ' : '') + (b ? 'off' : ''), `aria-pressed="${on}" ${b ? 'aria-disabled="true"' : ''}`); }).join('')}</div>` +
      (S.tab === 'Finish' ? `<p class="wet"><span>Wet toppings</span><span class="pips">${[1, 2, 3].map(n => `<i class="${n <= wet ? 'on' : ''}"></i>`).join('')}</span><b>${wet} of 3</b></p>` : '') +
      `<div class="note ${note ? 'show' : ''}" role="status">${note ? `<p>${note.t}</p>${(note.acts || []).map(a => btn(a[0], a[2] || '', a[1])).join('')}` : `<p class="hint">Tap an ingredient to add it, tap again to remove it.</p>`}</div></section>` +
      `<div class="act">${btn('undo', '', icon('undo') + 'Undo', 'side', S.hist.length ? '' : 'disabled')}${btn('oven', '', icon('flame') + 'Into the oven', 'main')}</div>`;
  },

  bake: o => guest(o) + `<section class="work baking"><h2 tabindex="-1">Take it out when it is ${BAKE[o.bake][2].toLowerCase()}</h2><div class="hearth">${ovenArt()}<div class="inside">${pizzaNow(o)}</div></div>` +
    `<div class="gauge"><div class="zones">${Object.entries(BAKE).map(([k, z]) => `<span class="${k} ${k === o.bake ? 'goal' : ''}" style="flex:${Math.min(z[1], 100) - z[0]}"><b>${z[2]}</b></span>`).join('')}</div><i id="needle"></i></div></section><div class="act">${btn('out', '', 'Take it out', 'main')}</div>`,

  result: o => { const r = S.res, first = r.rows.filter(x => !x.ok), mood = r.stars === 5 ? 'happy' : r.stars >= 4 ? 'ok' : r.bad || r.stars < 3 ? 'sad' : 'wait';
    const head = r.stars === 5 ? 'Exactly what I ordered!' : r.bad ? 'I cannot eat this one.' : r.stars >= 4 ? 'So close to perfect.' : 'This is not quite my order.';
    return `<section class="served"><div class="window"><div class="awning"></div>${person(o.who, mood)}</div><div class="plate">${pizza({ L: S.L, R: S.R }, { heat: S.heat })}</div></section><section class="bill"><h2 tabindex="-1">${head}</h2>${starRow(r.stars)}<ul>${[...first, ...r.rows.filter(x => x.ok)].map(x => `<li class="${x.ok ? 'ok' : 'no'}">${icon(x.ok ? 'check' : 'close', 20)}<span><b>${{ L: 'Left: ', R: 'Right: ' }[x.at] || ''}${x.t}</b>${!x.ok ? `<small>${x.why}</small>` : ''}</span></li>`).join('')}</ul>` +
      (S.solo ? '' : `<dl><div><dt>Pizza</dt><dd>${money(r.pay)}</dd></div><div><dt>Tip</dt><dd>${money(r.tip)}</dd></div></dl>`) + `<div class="act in">${S.solo ? btn('retry', '', 'Cook it again', 'side') : ''}${btn('next', '', S.solo ? 'Back to the menu' : S.i < S.queue.length - 1 ? 'Next customer' : 'Close the kitchen', 'main')}</div></section>`; },

  end: () => { const avg = S.log.reduce((a, l) => a + l.stars, 0) / S.log.length, rank = avg >= 4.8 ? 'Head pizzaiolo' : avg >= 4 ? 'Sous chef' : avg >= 3 ? 'Line cook' : 'Kitchen trainee';
    return `<section class="endcard"><div class="sum"><p>${S.mode === 'rush' ? 'Rush hour' : 'Relaxed'} shift</p><h2 tabindex="-1">${rank}</h2><strong>${money(S.sum)}</strong><p>${S.record && S.old ? `New best, up from ${money(S.old)}` : S.record ? 'Your first best shift' : `Your best is ${money(S.old)}`}</p></div><ul>${S.log.map(l => `<li>${person(l.who, l.stars === 5 ? 'happy' : l.stars >= 4 ? 'ok' : 'sad')}<span><b>${l.who}</b>${starRow(l.stars)}</span><strong>${money(l.pay)}</strong></li>`).join('')}</ul><div class="act in">${btn('leave', '', 'Back to the site', 'side')}${btn('again', '', 'Play again', 'main')}</div></section>`; }
};
export function draw() {
  const g = $('#game'), f = document.activeElement?.id, play = !['start', 'end'].includes(S.step);
  const earned = (S.log || []).reduce((a, l) => a + l.pay, 0);
  g.className = 'st-' + S.step;
  g.innerHTML = `<header class="bar1">${btn('leave', 'x', icon('close', 22), 'rnd', 'aria-label="Leave the game"')}<div class="where">${play && !S.solo ? `<b><span class="wd">Customer </span>${S.i + 1} of ${S.queue.length}</b><span>${money(earned)} earned</span>` : `<b>${S.solo ? 'Practice' : 'Artisan Slice'}</b><span>${S.solo ? MENU.find(m => m.id === S.solo).n : 'Kitchen'}</span>`}</div>${play ? steps() : ''}<div class="tools">${S.mode === 'rush' && ['size', 'build', 'bake'].includes(S.step) ? btn('pause', 'x', icon('pause', 22), 'rnd', 'aria-label="Pause"') : ''}${btn('mute', 'x', icon(isMuted() ? 'mute' : 'sound', 22), 'rnd', `aria-label="${isMuted() ? 'Turn sound on' : 'Turn sound off'}"`)}</div></header><div class="stage">${VIEW[S.step](play ? order() : null)}</div>` +
    (ask ? `<div class="veil"><div class="sheet" role="alertdialog" aria-modal="true" aria-labelledby="askt"><h2 id="askt">${ask.t}</h2><ul>${ask.d.map(x => `<li>${x}</li>`).join('')}</ul><div>${ask.leave ? btn('leave-ok', '', 'Leave', 'side') + btn('stay', '', 'Keep cooking', 'main') : btn('oven-sure', '', 'Bake anyway', 'side') + btn('ask-x', '', 'Go back and fix', 'main')}</div></div></div>`
      : S.paused ? `<div class="veil"><div class="sheet" role="alertdialog" aria-modal="true" aria-labelledby="askt"><h2 id="askt">Kitchen paused</h2><p>The clock has stopped.</p><div>${btn('pause', '', 'Keep cooking', 'main')}</div></div></div>` : '');
  const el = ask || S.paused ? g.querySelector('.sheet .main') : f && document.getElementById(f);
  if (el && !el.disabled) el.focus({ preventScroll: true }); else if (S.step !== draw.was) g.querySelector('h2[tabindex]')?.focus({ preventScroll: true });
  draw.was = S.step; paint();
}
function paint() { // hanya pembaruan ringan per frame
  const p = $('#pat'); if (p) p.style.transform = `scaleX(${Math.max(0, S.left / limitOf(order()))})`;
  if (S.step === 'bake') { const n = $('#needle'), [a, b] = bakeLook(S.heat); if (n) n.style.left = S.heat + '%'; const q = $('.inside .b1'), w = $('.inside .b2'); q?.setAttribute('opacity', a); w?.setAttribute('opacity', b); }
}
export function tick(t) {
  const dt = Math.min(.1, (t - last) / 1000 || 0); last = t;
  if (document.body.classList.contains('play') && !S.paused && !ask) {
    if (S.mode === 'rush' && ['size', 'build', 'bake'].includes(S.step)) { const m = moodNow(); S.left = Math.max(0, S.left - dt); if (moodNow() !== m) $('#face').innerHTML = person(order().who, moodNow()); }
    if (S.step === 'bake') { S.heat = Math.min(100, S.heat + dt * (S.mode === 'rush' ? 14 : 9)); if (S.heat >= 100) takeOut(); }
    paint();
  }
  requestAnimationFrame(tick);
}

// ================= INPUT =================
// Seret bahan ke pizza dengan mouse. Di layar sentuh, cukup ketuk.
let drag = null, skip = false;
export const skipClick = () => { const s = skip; skip = false; return s; }; // klik setelah menyeret tidak dihitung
document.addEventListener('pointerdown', e => { skip = false; const b = e.target.closest('[data-a=ing]'); if (b && e.pointerType === 'mouse' && e.button === 0) drag = { id: b.dataset.v, x: e.clientX, y: e.clientY }; });
document.addEventListener('pointermove', e => {
  if (!drag) return;
  if (!drag.el && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) { drag.el = document.createElement('div'); drag.el.className = 'ghost'; drag.el.innerHTML = ingIcon(drag.id, 72); document.body.append(drag.el); }
  if (drag.el) drag.el.style.transform = `translate(${e.clientX - 36}px,${e.clientY - 36}px)`;
});
document.addEventListener('pointerup', e => {
  const d = drag; drag = null; if (!d?.el) return; d.el.remove(); skip = true; setTimeout(() => skip = false, 0);
  const r = $('.peel .pizza')?.getBoundingClientRect(); if (!r || e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
  const side = split(order()) ? (e.clientX < r.left + r.width / 2 ? 'L' : 'R') : S.side;
  S.side = side; if (isOn(d.id, side)) return draw(); put(d.id, side);
});
document.addEventListener('pointercancel', () => { drag?.el?.remove(); drag = null; });
document.addEventListener('keydown', e => {
  if (!document.body.classList.contains('play')) return;
  if (e.key === 'Escape') { if (ask) ask.leave ? gameActions.stay() : gameActions['ask-x'](); else if (note) gameActions['note-x'](); }
  if ((e.ctrlKey || e.metaKey) && e.key === 'z' && S.step === 'build' && !ask) { e.preventDefault(); gameActions.undo(); }
  if (e.key === 'Tab') { const b = [...document.querySelectorAll('.sheet button')]; if (b.length) { e.preventDefault(); b[(b.indexOf(document.activeElement) + (e.shiftKey ? b.length - 1 : 1)) % b.length].focus(); } }
});
