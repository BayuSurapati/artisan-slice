import test from 'node:test';
import assert from 'node:assert/strict';
import { PROTOTYPE, parseFigma } from '../src/links.js';

test('tautan Share prototype diubah menjadi tautan embed', () => {
  const r = parseFigma('https://www.figma.com/proto/AbC123/My-App?node-id=12-34&p=f&t=xyz&scaling=min-zoom&starting-point-node-id=12%3A34&page-id=80%3A12');
  const e = new URL(r.embed), o = new URL(r.open);
  assert.equal(e.origin + e.pathname, 'https://embed.figma.com/proto/AbC123/My-App');
  assert.equal(e.searchParams.get('node-id'), '12-34');
  assert.equal(e.searchParams.get('starting-point-node-id'), '12:34');
  assert.ok(e.searchParams.get('embed-host'));
  assert.equal(o.hostname, 'www.figma.com');
  assert.equal(o.searchParams.get('t'), null);
});
test('tautan selain Figma ditolak', () => {
  for (const u of ['', 'abc', 'https://notfigma.com/proto/x', 'https://evil.com/figma.com/proto/x', 'javascript:alert(1)']) assert.equal(parseFigma(u), null);
});
test('tautan di src/links.js valid', () => {
  assert.ok(parseFigma(PROTOTYPE.main), 'PROTOTYPE.main bukan tautan prototipe Figma');
  for (const f of PROTOTYPE.flows) assert.ok(!f.url || parseFigma(f.url), `${f.title}: tautan tidak dikenali`);
});

test('tautan yang disalin setelah splash lewat tetap mulai dari titik awal alur', () => {
  const { open, embed } = parseFigma('https://www.figma.com/proto/abc123/Pizza?page-id=80%3A12&node-id=173-3900&t=x&starting-point-node-id=173%3A3772');
  for (const l of [open, embed]) assert.equal(new URL(l).searchParams.get('node-id'), '173-3772');
});
