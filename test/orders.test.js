// Memastikan setiap pesanan pelanggan bisa diselesaikan dengan sempurna.
// Jalankan `npm test` setelah menambah pesanan atau pizza di src/data.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ING, ORDERS, MENU, SIZE } from '../src/data.js';
import { judge } from '../src/rules.js';

const ofKind = k => Object.keys(ING).filter(id => ING[id].kind === k);
const HEAT = { soft: 50, golden: 65, well: 80 };

// Semua kombinasi saus dan keju, dengan bahan wajib plus paling banyak satu topping tambahan.
function candidates({ must }) {
  const pick = kind => { const m = must.filter(id => ING[id].kind === kind); return m.length ? m : ofKind(kind); };
  const tops = must.filter(id => ING[id].kind === 'top');
  return pick('sauce').flatMap(sauce => pick('cheese').flatMap(cheese =>
    [null, ...ofKind('top')].map(extra => ({ sauce, cheese, tops: [...new Set([...tops, ...(extra ? [extra] : [])])].map((id, s) => ({ id, s })) }))));
}

for (const o of ORDERS) {
  test(`pesanan ${o.id} bisa diselesaikan`, () => {
    const size = Object.keys(SIZE).find(k => o.p >= SIZE[k].min && o.p <= SIZE[k].max);
    assert.ok(size, 'tidak ada ukuran yang cocok');
    const perfect = (L, R) => judge(o, { size, heat: HEAT[o.bake], L, R }).every(r => r.ok);
    const ok = o.W ? candidates(o.W).some(h => perfect(h, h)) : candidates(o.L).some(L => candidates(o.R).some(R => perfect(L, R)));
    assert.ok(ok, 'tidak ada kombinasi bahan yang memenuhi tiket');
  });
}

test('semua bahan di menu dikenal', () => {
  for (const m of MENU) for (const id of [m.sauce, m.cheese, ...m.tops]) assert.ok(ING[id], `${m.n}: ${id}`);
});
