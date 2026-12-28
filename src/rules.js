// Aturan penilaian. Fungsi murni tanpa DOM, jadi bisa diuji dengan `npm test`.
import { ING, DIET, SIZE, BAKE, FOLK_NEED } from './data.js';

export const split = o => !o.W; // true kalau pesanannya half-and-half
export const items = h => [h.sauce, h.cheese, ...h.tops.map(t => t.id)].filter(Boolean);
export const heatOf = h => Math.min(3, items(h).reduce((a, i) => a + (ING[i].hot || 0), 0));
export const wetOf = h => h.tops.filter(t => ING[t.id].wet).length;
export const dietBreak = (h, d) => items(h).filter(i => DIET[d].bad(ING[i]));
export const chilies = n => n === 0 ? 'no chili' : n === 1 ? '1 chili' : n + ' chilies';
export const hotText = ([a, b]) => b === 0 ? 'Not spicy' : a === b ? `Exactly ${chilies(a)}` : a === 0 ? `Up to ${chilies(b)}` : b === 3 ? `At least ${chilies(a)}` : `${a} to ${chilies(b)}`;
const bakeOf = h => Object.keys(BAKE).find(k => h >= BAKE[k][0] && h < BAKE[k][1]) || 'burnt';
const list = a => a.map(i => ING[i].n).join(', ');
export function judge(o, s) {
  const out = [], z = SIZE[s.size];
  out.push({ at: 'pizza', key: 'size', ok: !!z && o.p >= z.min && o.p <= z.max, w: 1, t: `Enough for ${o.p} ${o.p === 1 ? 'person' : 'people'}`, why: z ? `${z.n} feeds ${FOLK_NEED[s.size]}` : '' });
  for (const d of o.all) { const b = [...new Set([...dietBreak(s.L, d), ...dietBreak(s.R, d)])]; out.push({ at: 'pizza', key: d, diet: 1, ok: !b.length, w: 2, t: DIET[d].n, why: b.length ? `Found ${list(b)}. Halves touch, so this counts for the whole pizza` : '' }); }
  for (const k of split(o) ? ['L', 'R'] : ['W']) {
    const q = o[k], hs = k === 'W' ? [s.L, s.R] : [s[k]], both = f => hs.every(f);
    for (const m of q.must) out.push({ at: k, key: m, ok: both(h => m === 'nocheese' ? !h.cheese || h.cheese === m : items(h).includes(m)), w: 1, t: ING[m].n, why: 'It was on the ticket but not on the pizza' });
    for (const d of q.diet || []) { const b = [...new Set(hs.flatMap(h => dietBreak(h, d)))]; out.push({ at: k, key: d, diet: 1, ok: !b.length, w: 2, t: DIET[d].n, why: b.length ? `${list(b)} ${b.length > 1 ? 'are' : 'is'} not ${d}` : '' }); }
    if (q.hot) out.push({ at: k, key: 'hot', ok: both(h => heatOf(h) >= q.hot[0] && heatOf(h) <= q.hot[1]), w: 1, t: hotText(q.hot), why: `You served ${chilies(Math.max(...hs.map(heatOf)))}` });
  }
  if (s.heat != null) { const b = bakeOf(s.heat); out.push({ at: 'pizza', key: 'bake', ok: b === o.bake, w: 1, t: `${BAKE[o.bake][2]} crust`, why: `It came out ${BAKE[b][2].toLowerCase()}` }); }
  return out;
}
