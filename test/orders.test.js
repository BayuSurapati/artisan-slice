// Memastikan setiap pesanan pelanggan bisa diselesaikan dengan sempurna.
// Jalankan `npm test` setelah menambah pesanan atau pizza di src/data.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ING, ORDERS, MENU, SHELF } from '../src/data.js';
import { judge, score } from '../src/rules.js';

const perfect = o => ({ sauce: o.sauce, sauceCov: 1, cheeseCov: o.cheese ? 1 : 0, heat: 60, tops: o.tops.flatMap(([id, n, s]) => Array.from({ length: n }, (_, i) => ({ id, x: s === 'L' ? -40 : s === 'R' ? 40 : i % 2 ? 40 : -40, y: 0 }))) });
const stars = (o, p) => score(judge(o, p)).stars;

for (const o of ORDERS) {
  test(`pesanan ${o.id} bisa diselesaikan`, () => {
    assert.ok(SHELF.sauces.includes(o.sauce), `saus ${o.sauce} tidak ada di rak`);
    for (const [id] of o.tops) assert.ok(SHELF.tops.includes(id), `${id} tidak ada di rak`);
    assert.equal(stars(o, perfect(o)), 5);
  });
}
test('kesalahan mengurangi bintang', () => {
  const o = ORDERS.find(x => x.id === 'sari'), p = perfect(o);
  assert.ok(stars(o, { ...p, heat: 95 }) < 5, 'gosong');
  assert.ok(stars(o, { ...p, cheeseCov: 0 }) < 5, 'tanpa keju');
  assert.ok(stars(o, { ...p, tops: p.tops.map(t => ({ ...t, x: -t.x })) }) < 5, 'sisi tertukar');
  assert.ok(stars(o, { ...p, tops: [...p.tops, { id: 'corn', x: 10, y: 0 }] }) < 5, 'topping yang tidak dipesan');
});
test('semua bahan di menu dikenal', () => {
  for (const m of MENU) for (const id of [m.sauce, m.cheese, ...m.tops]) assert.ok(ING[id], `${m.n}: ${id}`);
});
