// Aturan diet, pedas, dan penilaian. Fungsi murni tanpa DOM, jadi bisa diuji dengan `npm test`.
import { ING, DIET, BAKE } from './data.js';

// ---------- label di kartu menu ----------
export const items = h => [h.sauce, h.cheese, ...h.tops.map(t => t.id)].filter(Boolean);
export const heatOf = h => Math.min(3, items(h).reduce((a, i) => a + (ING[i].hot || 0), 0));
export const dietBreak = (h, d) => items(h).filter(i => DIET[d].bad(ING[i]));

// ---------- game ----------
export const sideOf = x => x < 0 ? 'L' : 'R';
export const count = (tops, id, side) => tops.filter(t => t.id === id && (!side || sideOf(t.x) === side)).length;
const HALF = { L: ' on the left half', R: ' on the right half' }, name = id => ING[id].n.toLowerCase();

// o = pesanan, p = { sauce, sauceCov, cheeseCov, tops: [{ id, x, y }], heat }.
// Tiap baris: ok, tip (petunjuk saat memasak), use (mangkuk yang perlu disorot), why (alasan di akhir).
export function judge(o, p) {
  const out = [];
  out.push({ key: 'sauce', use: o.sauce, ok: p.sauce === o.sauce && p.sauceCov >= .7, tip: p.sauce && p.sauce !== o.sauce ? `Wrong sauce. Spread ${name(o.sauce)} over it.` : `Drag ${name(o.sauce)} all over the dough.`, why: p.sauce !== o.sauce ? `I asked for ${name(o.sauce)}.` : 'The sauce did not reach the edges.' });
  out.push(o.cheese
    ? { key: 'cheese', use: 'mozz', ok: p.cheeseCov >= .6, tip: 'Sprinkle mozzarella all over the pizza.', why: p.cheeseCov > .05 ? 'There was not enough mozzarella.' : 'You forgot the mozzarella.' }
    : { key: 'cheese', ok: p.cheeseCov < .02, tip: 'No cheese on this one. Press Undo.', why: 'I asked for no cheese.' });
  for (const [id, n, side] of o.tops) {
    const c = count(p.tops, id, side), at = side ? HALF[side] : '';
    out.push({ key: id + (side || ''), use: c < n ? id : null, ok: c >= n && c <= n + 2, tip: c < n ? `Drop ${n - c}${c ? ' more' : ''} ${name(id)}${at}.` : `Too much ${name(id)}. Drag some off.`, why: `I asked for ${n} ${name(id)}${at} and got ${c}.` });
  }
  const extra = p.tops.filter(t => !o.tops.some(([id, , side]) => id === t.id && (!side || side === sideOf(t.x))));
  if (extra.length) { const e = extra[0], moved = o.tops.some(([id]) => id === e.id); out.push({ key: 'extra', ok: false, tip: moved ? `Some ${name(e.id)} is on the wrong half. Drag it over.` : `${ING[e.id].n} is not on the ticket. Drag it off.`, why: moved ? `Some ${name(e.id)} was on the wrong half.` : `I did not order ${name(e.id)}.` }); }
  if (p.heat != null) { const z = Object.keys(BAKE).find(k => p.heat < BAKE[k][1]) || 'burnt'; out.push({ key: 'bake', ok: z === 'golden', tip: '', why: z === 'raw' ? 'The middle was still raw.' : 'The crust was burnt.' }); }
  return out;
}
export function score(rows) {
  const part = rows.filter(r => r.ok).length / rows.length;
  return { stars: part === 1 ? 5 : Math.max(1, Math.min(4, Math.round(part * 5))), pay: Math.round(1200 * part * part) / 100 };
}
