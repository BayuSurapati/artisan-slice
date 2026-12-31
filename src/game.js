// Game dapur: seret saus, keju, dan topping ke adonan, masukkan ke oven, lalu sajikan.
// Semua gerakan juga bisa dilakukan dengan ketukan atau keyboard.
import { ING, MENU, ORDERS, SHELF, BAKE } from './data.js';
import { icon, ingIcon, piece, dough, person, ovenArt, SAUCE } from './art.js';
import { judge, count, sideOf, score } from './rules.js';
import { snd, isMuted, toggleMute } from './sound.js';
import { mem } from './storage.js';
import { $, btn, money, starRow, photo } from './ui.js';

const R = 104;            // jari-jari area topping (pizza digambar dari -160 sampai 160)
const PATIENCE = 80;      // detik sampai tip habis
const SPEED = 9;          // kecepatan oven, dalam derajat jarum per detik
const DOTS = [];          // titik-titik untuk mengukur seberapa rata saus dan keju
for (let x = -96; x <= 96; x += 12) for (let y = -96; y <= 96; y += 12) if (Math.hypot(x, y) < 97) DOTS.push([x, y]);

let S = { step: 'start' }, drag = null, skip = false, last = 0, was = '';
const order = () => S.queue[S.i];

// ================= ALUR =================
export function begin(mode, id) {
  if (mode === 'solo') {
    const m = MENU.find(x => x.id === id), tops = m.tops.filter(piece);
    const o = { id, who: 'Chef Ayu', solo: 1, sauce: m.sauce, cheese: m.cheese !== 'nocheese', tops: tops.map(t => [t, 3]), say: `Let's practise ${m.n}. Follow the ticket, one line at a time.` };
    const fill = (need, all, n) => [...need, ...all.filter(x => !need.includes(x))].slice(0, n);
    S = { queue: [o], i: 0, log: [], solo: id, shelf: { sauces: fill([m.sauce], SHELF.sauces, 3), tops: fill(tops, SHELF.tops, 8) } };
  } else {
    const seen = mem.get('seen2', []), lv = [...new Set(ORDERS.map(o => o.lv))];
    const queue = lv.map(l => { const c = ORDERS.filter(o => o.lv === l), f = c.filter(o => !seen.includes(o.id)), p = f.length ? f : c; return p[Math.random() * p.length | 0]; });
    mem.set('seen2', queue.map(o => o.id));
    S = { queue, i: 0, log: [], shelf: SHELF };
  }
  open();
}
function open() {
  Object.assign(S, { step: 'build', sauce: null, sauced: new Set(), cheesed: new Set(), tops: [], hist: [], heat: null, left: PATIENCE, res: null, ask: false });
  draw();
}
const pizzaNow = () => ({ sauce: S.sauce, sauceCov: S.sauced.size / DOTS.length, cheeseCov: S.cheesed.size / DOTS.length, tops: S.tops, heat: S.heat });
function bake() {
  if (S.step !== 'build') return;
  if (!S.sauce) { snd.no(); return hint('The dough is still empty. Start with the sauce.'); }
  S.step = 'bake'; S.heat = 0; melt(); snd.go();
  $('.mouth').append($('.pz')); $('#game').className = 'st-bake'; $('#oven').setAttribute('aria-label', 'Take the pizza out and serve it');
  refresh();
}
function serve() {
  if (S.step !== 'bake') return;
  const o = order(), rows = judge(o, pizzaNow()), { stars, pay } = score(rows), tip = stars === 5 && !S.solo ? 1 + 4 * S.left / PATIENCE : 0;
  S.res = { rows, stars, pay, tip }; S.log.push({ who: o.who, stars, pay: pay + tip }); S.step = 'result';
  stars === 5 ? snd.win() : snd.meh();
  const pz = $('.pz'); $('#game').className = 'st-result';
  $('#face').innerHTML = person(o.who, stars === 5 ? 'happy' : stars === 4 ? 'ok' : 'sad');
  $('#result').innerHTML = resultCard(o); $('.plate').append(pz); $('#result').hidden = false; $('#result h2').focus({ preventScroll: true });
  refresh();
}
function finish() {
  const sum = S.log.reduce((a, l) => a + l.pay, 0), old = mem.get('best2', 0);
  Object.assign(S, { step: 'end', sum, old, record: sum > old }); if (S.record) mem.set('best2', sum);
  draw();
}
function leave(h = '#home') { S = { step: 'start' }; location.hash = h; }

export const gameActions = {
  shift: () => begin('shift'),
  bowl: v => { if (S.step === 'build') tap(v); },
  oven: () => S.step === 'bake' ? serve() : bake(),
  undo: () => undo(),
  next: () => S.solo ? leave('#menu') : ++S.i < S.queue.length ? open() : finish(),
  retry: () => begin('solo', S.solo),
  mute: () => { toggleMute(); snd.pop(); const b = $('#b-mute-x'); b.innerHTML = icon(isMuted() ? 'mute' : 'sound', 22); b.setAttribute('aria-label', isMuted() ? 'Turn sound on' : 'Turn sound off'); },
  leave: () => { if (['build', 'bake', 'result'].includes(S.step) && !S.solo) { S.ask = true; $('#ask').hidden = false; $('#ask .main').focus(); } else leave(); },
  'leave-ok': () => leave(),
  stay: () => { S.ask = false; $('#ask').hidden = true; $('#b-leave-x').focus(); }
};

// ================= PIZZA =================
const ctx = id => { const c = $(id).getContext('2d'); c.setTransform(2, 0, 0, 2, 320, 320); return c; };
const disc = c => { c.beginPath(); c.arc(0, 0, R, 0, 7); };
const rnd = n => (Math.random() - .5) * 2 * n;
const cover = (set, x, y, r) => DOTS.forEach((d, i) => { if (Math.hypot(d[0] - x, d[1] - y) < r) set.add(i); });
const save = () => { S.hist.push({ sauce: S.sauce, sauced: new Set(S.sauced), cheesed: new Set(S.cheesed), tops: S.tops.map(t => ({ ...t })) }); if (S.hist.length > 30) S.hist.shift(); };

function sauceAt(id, x, y) {
  if (S.sauce !== id) { S.sauce = id; S.sauced.clear(); const c = ctx('#c-sauce'); c.clearRect(-160, -160, 320, 320); }
  const c = ctx('#c-sauce'); c.save(); disc(c); c.clip();
  c.fillStyle = SAUCE[id][0]; c.beginPath(); c.arc(x, y, 27, 0, 7); c.fill();
  c.strokeStyle = SAUCE[id][1]; c.globalAlpha = .22; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, 16, rnd(3), rnd(3) + 1.5); c.stroke(); c.restore();
  cover(S.sauced, x, y, 30);
}
function sauceAll(id) {
  S.sauce = id; DOTS.forEach((_, i) => S.sauced.add(i));
  const c = ctx('#c-sauce'); c.clearRect(-160, -160, 320, 320); disc(c); c.fillStyle = SAUCE[id][0]; c.fill();
  c.strokeStyle = SAUCE[id][1]; c.lineWidth = 7; c.stroke(); c.lineCap = 'round'; c.globalAlpha = .4; c.lineWidth = 4;
  for (const r of [26, 50, 74]) { c.beginPath(); c.arc(0, 0, r, r / 20, r / 20 + 4.6); c.stroke(); }
  c.globalAlpha = 1;
}
function cheeseAt(x, y, n = 4) {
  const c = ctx('#c-cheese'); c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const a = x + rnd(20), b = y + rnd(20), t = rnd(3); if (Math.hypot(a, b) > R - 6) continue;
    const u = Math.cos(t) * 6, v = Math.sin(t) * 6;
    for (const [w, col, dy] of [[5.5, '#E3BE6C', 1.4], [4.5, '#FFF3CF', 0]]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); c.moveTo(a - u, b - v + dy); c.lineTo(a + u, b + v + dy); c.stroke(); }
  }
  cover(S.cheesed, x, y, 25);
}
const cheeseAll = () => DOTS.forEach((d, i) => { if (!S.cheesed.has(i) || Math.random() < .25) cheeseAt(d[0], d[1], 3); });
// Keju meleleh: lapisan ini perlahan muncul selagi pizza dipanggang.
function melt() {
  const c = ctx('#c-melt'); c.clearRect(-160, -160, 320, 320); c.save(); disc(c); c.clip();
  const on = DOTS.filter((_, i) => S.cheesed.has(i));
  for (const [col, r, dy, p] of [['#EDC978', 13, 2, 1], ['#FFEDBC', 12, 0, 1], ['#E09B3D', 4, 0, .22]]) { c.fillStyle = col; for (const d of on) { if (Math.random() > p) continue; c.beginPath(); c.ellipse(d[0] + rnd(4), d[1] + dy + rnd(4), r + rnd(3), r + rnd(3), rnd(3), 0, 7); c.fill(); } }
  c.restore();
}
function bits(pop) {
  $('#bits').innerHTML = S.tops.map((t, i) => `<g class="bit" data-i="${i}" transform="translate(${t.x.toFixed(1)} ${t.y.toFixed(1)}) rotate(${t.a | 0}) scale(1.35)"><circle r="17" fill="transparent"/><g class="${i === pop ? 'drop' : ''}">${piece(t.id)}</g></g>`).join('');
}
function drop(id, x, y) { S.tops.push({ id, x, y, a: Math.random() * 360 }); bits(S.tops.length - 1); snd.pop(); }

// Ketukan atau Enter pada mangkuk: dapur yang menaruhnya di tempat yang pas.
function tap(id) {
  save(); const k = ING[id].kind;
  if (k === 'sauce') { sauceAll(id); snd.pop(); } else if (k === 'cheese') { cheeseAll(); snd.pop(); }
  else {
    const want = order().tops.find(([t, n, s]) => t === id && count(S.tops, id, s) < n), side = want?.[2];
    let best = null, far = -1;
    for (let i = 0; i < 80; i++) {
      const a = Math.random() * 7, d = Math.sqrt(Math.random()) * 84, x = Math.cos(a) * d, y = Math.sin(a) * d;
      if (side && (sideOf(x) !== side || Math.abs(x) < 16)) continue;
      const m = Math.min(200, ...S.tops.map(t => Math.hypot(t.x - x, t.y - y))); if (m > far) { far = m; best = [x, y]; }
    }
    drop(id, ...best);
  }
  refresh();
}
function undo() {
  const h = S.step === 'build' && S.hist.pop(); if (!h) return;
  Object.assign(S, h); snd.off();
  for (const [id, set] of [['#c-sauce', h.sauced], ['#c-cheese', h.cheesed]]) {
    ctx(id).clearRect(-160, -160, 320, 320); const pts = DOTS.filter((_, i) => set.has(i));
    if (id === '#c-cheese') pts.forEach(d => cheeseAt(d[0], d[1], 3)); else if (pts.length === DOTS.length) sauceAll(h.sauce); else pts.forEach(d => sauceAt(h.sauce, d[0], d[1]));
  }
  bits(); refresh();
}

// ================= TAMPILAN =================
const LINE = { L: 'on the left', R: 'on the right' };
function ticket(o) {
  const row = (key, ic, t, n = '') => `<li data-k="${key}">${ic}<span>${t}</span>${n ? `<b>${n}</b>` : ''}<i>${icon('check', 16)}</i></li>`;
  return `<ul class="ticket" id="ticket" aria-label="Order ticket">${row('sauce', ingIcon(o.sauce, 32), ING[o.sauce].n)}${row('cheese', ingIcon(o.cheese ? 'mozz' : 'nocheese', 32), o.cheese ? 'Mozzarella' : 'No cheese')}${o.tops.map(([id, n, s]) => row(id + (s || ''), ingIcon(id, 32), `${ING[id].n}${s ? `<small>${LINE[s]}</small>` : ''}`, '×' + n)).join('')}</ul>`;
}
const bowl = id => btn('bowl', id, `${ingIcon(id, 54)}<span>${ING[id].n}</span>`, 'bowl');
const head = () => { const play = S.queue && S.step !== 'end', e = (S.log || []).reduce((a, l) => a + l.pay, 0);
  return `<header class="bar1">${btn('leave', 'x', icon('close', 22), 'rnd', 'aria-label="Leave the game"')}<div class="where"><b>${S.solo ? 'Practice' : play ? `Customer ${S.i + 1} of ${S.queue.length}` : 'Artisan Slice'}</b><span id="earned">${S.solo ? MENU.find(m => m.id === S.solo).n : play ? money(e) + ' earned' : 'Kitchen'}</span></div>${btn('mute', 'x', icon(isMuted() ? 'mute' : 'sound', 22), 'rnd', `aria-label="${isMuted() ? 'Turn sound on' : 'Turn sound off'}"`)}</header>`; };

const VIEW = {
  start: () => `<div class="hello"><div class="lineup">${['Sari', 'Yu-Chen', 'Tom', 'Priya'].map(n => person(n, 'happy')).join('')}</div><div class="card"><h2 tabindex="-1">Drag, drop, bake, serve</h2>` +
    `<ol class="how"><li>${ingIcon('tomato', 64)}<span><b>Spread and sprinkle</b>Drag the sauce and cheese over the dough.</span></li><li>${ingIcon('corn', 64)}<span><b>Drop the toppings</b>Put each piece where you want it.</span></li><li>${icon('flame', 48)}<span><b>Bake and serve</b>Slide it into the oven, pull it out when it is golden.</span></li></ol>` +
    `<div class="row">${btn('shift', '', 'Open the kitchen', 'main')}</div>${mem.get('best2', 0) ? `<p class="best">Your best shift: ${money(mem.get('best2', 0))}</p>` : ''}</div></div>`,

  build: () => { const o = order();
    return `<section class="guest" id="guest" aria-label="Customer"><div class="window"><div class="awning"></div><div id="face">${person(o.who)}</div></div><div class="says"><b>${o.who}</b><p>${o.say}</p>${o.solo ? photo(MENU.find(m => m.id === o.id), 'mini') : `<div class="patience"><span>Tip</span><div class="bar"><i id="pat"></i></div></div>`}</div>${ticket(o)}</section>` +
      `<section class="counter"><p id="hint" role="status"></p><div class="board" id="board"><div class="slab"></div><div class="pz">${dough()}<canvas id="c-sauce" width="640" height="640"></canvas><canvas id="c-cheese" width="640" height="640"></canvas><canvas id="c-melt" width="640" height="640"></canvas><svg class="over" viewBox="-160 -160 320 320" aria-hidden="true">${o.tops.some(t => t[2]) ? '<path class="cut" d="M0-100V100"/>' : ''}<g id="bits"></g></svg><div class="burn"></div></div></div>${btn('undo', '', icon('undo') + 'Undo', 'side')}</section>` +
      `<section class="kiln"><button type="button" class="hearth" id="oven" data-a="oven" aria-label="Put the pizza in the oven">${ovenArt()}<span class="mouth"></span></button><div class="gauge"><div class="zones">${Object.entries(BAKE).map(([k, z]) => `<span class="${k}" style="flex:${z[1] - z[0]}">${z[2]}</span>`).join('')}</div><i id="needle"></i></div></section>` +
      `<section class="shelf" aria-label="Ingredients"><div class="grp g1"><h3>Sauce</h3><div>${S.shelf.sauces.map(bowl).join('')}</div></div><div class="grp g2"><h3>Cheese</h3><div>${bowl('mozz')}</div></div><div class="grp g3"><h3>Toppings</h3><div>${S.shelf.tops.map(bowl).join('')}</div></div></section>` +
      `<section id="result" class="result" hidden></section>`; },

  end: () => { const avg = S.log.reduce((a, l) => a + l.stars, 0) / S.log.length, rank = avg >= 4.8 ? 'Head pizzaiolo' : avg >= 4 ? 'Sous chef' : avg >= 3 ? 'Line cook' : 'Kitchen trainee';
    return `<div class="hello"><div class="endcard"><div class="sum"><p>Kitchen closed</p><h2 tabindex="-1">${rank}</h2><strong>${money(S.sum)}</strong><p>${S.record && S.old ? `New best, up from ${money(S.old)}` : S.record ? 'Your first best shift' : `Your best is ${money(S.old)}`}</p></div><ul>${S.log.map(l => `<li>${person(l.who, l.stars === 5 ? 'happy' : l.stars === 4 ? 'ok' : 'sad')}<span><b>${l.who}</b>${starRow(l.stars)}</span><strong>${money(l.pay)}</strong></li>`).join('')}</ul><div class="row">${btn('leave', 'x', 'Back to the site', 'side')}${btn('shift', '', 'Play again', 'main')}</div></div></div>`; }
};
function resultCard(o) {
  const { rows, stars, pay, tip } = S.res, miss = rows.filter(r => !r.ok), t = stars === 5 ? 'Exactly what I ordered!' : stars === 4 ? 'So close to perfect.' : miss.some(r => r.key === 'bake') && miss.length === 1 ? 'Tasty, but look at that crust.' : 'This is not quite my order.';
  return `<div class="plate"></div><div><h2 tabindex="-1">${t}</h2>${starRow(stars)}${miss.length ? `<ul>${miss.map(r => `<li>${icon('close', 18)}<span>${r.why}</span></li>`).join('')}</ul>` : ''}${o.solo ? '' : `<p class="pay"><b>${money(pay)}</b>${tip ? ` plus ${money(tip)} tip` : ''}</p>`}<div class="row">${S.solo ? btn('retry', '', 'Cook it again', 'side') : ''}${btn('next', '', S.solo ? 'Back to the menu' : S.i < S.queue.length - 1 ? 'Next customer' : 'Close the kitchen', 'main')}</div></div>`;
}
export function draw() {
  const g = $('#game'); if (S.step === 'bake' || S.step === 'result') return;
  g.className = 'st-' + S.step;
  g.innerHTML = head() + `<div class="floor">${VIEW[S.step]()}</div><div class="veil" id="ask" hidden><div class="sheet" role="alertdialog" aria-modal="true" aria-labelledby="askt"><h2 id="askt">Leave the kitchen?</h2><p>This shift and its earnings will be lost.</p><div class="row">${btn('leave-ok', '', 'Leave', 'side')}${btn('stay', '', 'Keep cooking', 'main')}</div></div></div>`;
  window.scrollTo(0, 0); $('#game h2[tabindex]')?.focus({ preventScroll: true });
  if (S.step === 'build') refresh();
}
const hint = t => { const h = $('#hint'); if (h && h.textContent !== t) h.textContent = t; };

// Petunjuk satu langkah: baris tiket pertama yang belum beres.
function refresh() {
  if (S.step === 'result') return;
  const o = order(), rows = judge(o, pizzaNow()), todo = rows.find(r => !r.ok && r.key !== 'bake');
  document.querySelectorAll('#ticket li').forEach(li => li.classList.toggle('done', !!rows.find(r => r.key === li.dataset.k)?.ok));
  document.querySelectorAll('.bowl').forEach(b => b.classList.toggle('want', S.step === 'build' && todo?.use === b.dataset.v));
  $('#b-undo-').disabled = S.step !== 'build' || !S.hist.length;
  $('#game').classList.toggle('ready', S.step === 'build' && !todo);
  if (S.step === 'build') hint(todo ? todo.tip : 'All done. Slide the pizza into the oven.'); else heatHint();
}
function heatHint() { const z = Object.keys(BAKE).find(k => S.heat < BAKE[k][1]) || 'burnt'; if (z === was && $('#hint').dataset.z === z) return; was = z; $('#hint').dataset.z = z; hint({ raw: 'Baking. Wait for the needle to reach Golden.', golden: `Golden! Drag the pizza to ${order().who}.`, burnt: 'It is burning. Get it out!' }[z]); if (z === 'golden') snd.pop(); }

export function tick(t) {
  const dt = Math.min(.1, (t - last) / 1000 || 0); last = t;
  if (document.body.classList.contains('play') && !S.ask && (S.step === 'build' || S.step === 'bake')) {
    if (!S.solo) { const low = S.left < PATIENCE * .3; S.left = Math.max(0, S.left - dt); $('#pat').style.transform = `scaleX(${S.left / PATIENCE})`; if (!low && S.left < PATIENCE * .3) $('#face').innerHTML = person(order().who, 'wait'); }
    if (S.step === 'bake') {
      S.heat = Math.min(100, S.heat + SPEED * dt); $('#needle').style.left = S.heat + '%';
      const p = $('.pz').style; p.setProperty('--gold', Math.min(1, S.heat / 50)); p.setProperty('--burn', Math.max(0, (S.heat - 72) / 34));
      heatHint();
    }
  }
  requestAnimationFrame(tick);
}

// ================= SERET =================
export const skipClick = () => { const s = skip; skip = false; return s; }; // klik setelah menyeret tidak dihitung
const inside = (e, el, pad = 0) => { const r = el.getBoundingClientRect(); return e.clientX > r.left - pad && e.clientX < r.right + pad && e.clientY > r.top - pad && e.clientY < r.bottom + pad; };
const spot = e => { const r = $('.pz').getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 320 - 160, (e.clientY - r.top) / r.height * 320 - 160]; };
function ghost(id) { const el = document.createElement('div'); el.className = 'ghost'; el.innerHTML = ING[id].kind === 'top' ? `<svg width="76" height="76" viewBox="-20 -20 40 40">${piece(id)}</svg>` : ingIcon(id, 76); document.body.append(el); return el; }

document.addEventListener('pointerdown', e => {
  skip = false; if (drag || e.button || S.ask || !['build', 'bake'].includes(S.step)) return;
  const b = e.target.closest('.bowl'), g = e.target.closest('.bit'), p = e.target.closest(S.step === 'bake' ? '#oven' : '.pz');
  const base = { pid: e.pointerId, x: e.clientX, y: e.clientY };
  if (S.step === 'build' && b) drag = { ...base, type: ING[b.dataset.v].kind === 'top' ? 'top' : 'spread', id: b.dataset.v };
  else if (S.step === 'build' && g) drag = { ...base, type: 'move', id: S.tops[g.dataset.i].id, i: +g.dataset.i, el0: g };
  else if (p) drag = { ...base, type: 'pizza' };
  if (drag && e.pointerType === 'mouse') e.preventDefault();
});
document.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.pid) return;
  if (!drag.on) {
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) return;
    drag.on = true; document.body.classList.add('dragging');
    if (drag.type === 'pizza') $('.pz').classList.add('held'); else { drag.el = ghost(drag.id); if (drag.type !== 'spread') save(); if (drag.el0) drag.el0.style.visibility = 'hidden'; }
  }
  if (drag.type === 'pizza') {
    $('.pz').style.translate = `${e.clientX - drag.x}px ${e.clientY - drag.y}px`;
    $(S.step === 'build' ? '#oven' : '#guest').classList.toggle('over', inside(e, $(S.step === 'build' ? '#oven' : '#guest'), 16));
    return;
  }
  drag.el.style.transform = `translate(${e.clientX - 38}px,${e.clientY - 38}px)`;
  if (drag.type === 'spread') {
    const [x, y] = spot(e), [px, py] = drag.p || [x, y], n = Math.max(1, Math.ceil(Math.hypot(x - px, y - py) / 9)); drag.p = [x, y];
    for (let i = 1; i <= n; i++) {
      const a = px + (x - px) * i / n, c = py + (y - py) * i / n; if (Math.hypot(a, c) > R + 14) continue;
      if (!drag.saved) { save(); drag.saved = true; snd.pop(); }
      if (ING[drag.id].kind === 'sauce') { sauceAt(drag.id, a, c); if (!drag.full && S.sauced.size > DOTS.length * .86) { drag.full = true; sauceAll(drag.id); snd.pop(); } }
      else { cheeseAt(a, c); if (!drag.full && S.cheesed.size > DOTS.length * .84) { drag.full = true; cheeseAll(); snd.pop(); } }
    }
    if (drag.saved) refresh();
  }
});
function end(e) {
  if (!drag || e.pointerId !== drag.pid) return;
  const d = drag; drag = null; document.body.classList.remove('dragging'); d.el?.remove();
  const off = e.type === 'pointercancel';
  if (!d.on) return; // hanya ketukan: ditangani oleh klik biasa
  skip = true; setTimeout(() => skip = false, 0);
  if (d.type === 'pizza') {
    const pz = $('.pz'), to = $(S.step === 'build' ? '#oven' : '#guest'), hit = !off && inside(e, to, 16);
    pz.classList.remove('held'); pz.style.translate = ''; to.classList.remove('over');
    if (hit) S.step === 'build' ? bake() : serve();
  } else if (d.type !== 'spread') {
    const [x, y] = spot(e), m = Math.hypot(x, y), ok = !off && m < 128, k = m > 92 ? 92 / m : 1; // tepat di pinggiran: digeser sedikit ke dalam
    if (d.type === 'move') { const t = S.tops.splice(d.i, 1)[0]; if (off) { S.tops.push(t); S.hist.pop(); bits(); } else if (ok) drop(t.id, x * k, y * k); else { bits(); snd.off(); } }
    else if (ok) drop(d.id, x * k, y * k); else S.hist.pop();
    refresh();
  }
}
document.addEventListener('touchmove', e => { if (drag) e.preventDefault(); }, { passive: false }); // halaman tidak ikut bergeser
document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end);
document.addEventListener('keydown', e => {
  if (!document.body.classList.contains('play')) return;
  if (S.ask && e.key === 'Escape') gameActions.stay();
  if (S.ask && e.key === 'Tab') { const b = [...document.querySelectorAll('.sheet button')]; e.preventDefault(); b[(b.indexOf(document.activeElement) + 1) % b.length].focus(); }
  if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); undo(); }
});
