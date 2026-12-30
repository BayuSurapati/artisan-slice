// Pembuka beranda: pizza besar yang bisa diputar. Satu putaran penuh = menu berikutnya.
// Semua foto punya pinggiran roti yang persis sama, jadi menu baru bisa "masuk" potong demi
// potong dari tepi kanan layar selagi pizzanya berputar.
import { MENU } from './data.js';
import { icon } from './art.js';
import { snd } from './sound.js';
import { $, btn, money, tagList } from './ui.js';

const SEAM = 90;            // arah masuknya menu baru: 90 derajat = kanan
const COMMIT = 45;          // geser lebih dari ini, pizza lanjut ke menu berikutnya
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const at = k => ((k % MENU.length) + MENU.length) % MENU.length;

let turn = 0;               // putaran yang mengganti menu (360 = satu menu)
let drift = -20;            // putaran pelan yang tidak mengganti menu
let vel = 0, target = 0, held = null, paused = false, seen = false, last = 0, shown = null;
const pics = [];            // satu <img> per menu, dimuat saat dibutuhkan

function pic(k) {
  const i = at(k);
  if (!pics[i]) { pics[i] = Object.assign(new Image(), { src: `/photos/cut/${MENU[i].photo}.webp`, alt: '', draggable: false }); $('#disc').append(pics[i]); }
  return pics[i];
}

function paint() {
  const k = Math.floor(turn / 360), t = turn - k * 360, a = pic(k), b = t ? pic(k + 1) : null;
  for (const p of pics) if (p) p.className = p === a ? 'a' : p === b ? 'b' : '';
  if (b) { b.style.setProperty('--from', `${SEAM - drift - t}deg`); b.style.setProperty('--t', `${t}deg`); }
  $('#disc').style.transform = `rotate(${drift + t}deg)`;
  const now = at(Math.round(turn / 360));
  if (now !== shown) label(now);
}

function label(i) {
  const m = MENU[i], first = shown === null;
  shown = i;
  $('#nowtxt').innerHTML = `<small>${m.from}</small><h2>${m.n}</h2>${tagList(m)}<span class="sr">${money(m.price)}, pizza ${i + 1} of ${MENU.length}</span>`;
  $('#price').textContent = money(m.price);
  $('#disc').setAttribute('aria-label', `${m.n} pizza`);
  if (first) return;
  const s = $('.price'); s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop');
}

function frame(now) {
  if (!seen) return;
  const dt = Math.min(.04, (now - last) / 1000 || 0); last = now;
  if (!held) {
    if (turn !== target) {
      // Pegas tanpa pantulan: berhenti pas di menu berikutnya.
      vel += (-26 * (turn - target) - 10.2 * vel) * dt; turn += vel * dt;
      if (Math.abs(turn - target) < .1 && Math.abs(vel) < 2) { turn = target; vel = 0; pic(turn / 360 + 1); pic(turn / 360 - 1); }
      paint();
    } else if (!paused && !calm.matches) { drift = (drift + 5 * dt) % 360; paint(); }
  }
  requestAnimationFrame(frame);
}

function go(to) {
  target = to; $('.spin').classList.add('spun');
  if (calm.matches) { turn = target; vel = 0; pic(turn / 360 + 1); pic(turn / 360 - 1); paint(); }
}

function drag() {
  const disc = $('#disc');
  const point = e => { const r = disc.parentElement.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; return { deg: Math.atan2(y, x) * 180 / Math.PI, far: Math.hypot(x, y) > r.width * .08 }; };
  disc.addEventListener('pointerdown', e => {
    if (e.button) return;
    disc.setPointerCapture(e.pointerId); disc.classList.add('held');
    held = { deg: point(e).deg, base: target, sum: 0, at: performance.now() }; vel = 0;
  });
  disc.addEventListener('pointermove', e => {
    if (!held) return;
    const p = point(e), now = performance.now(), d = ((p.deg - held.deg + 540) % 360) - 180;
    held.deg = p.deg;
    if (!p.far) return;       // terlalu dekat titik tengah: sudutnya tidak stabil
    turn += d; held.sum += Math.abs(d);
    vel = vel * .7 + d / Math.max(.008, (now - held.at) / 1000) * .3; held.at = now;
    paint();
  });
  const drop = e => {
    if (!held) return;
    const { base, sum, at: t } = held; held = null; disc.classList.remove('held');
    if (performance.now() - t > 90) vel = 0;
    const d = turn + vel * .25 - base;
    if (e.type === 'pointerup' && sum < 3) go(base + 360);        // ketukan biasa = menu berikutnya
    else if (e.type === 'pointerup' && Math.abs(d) > COMMIT) go(base + 360 * Math.sign(d) * Math.max(1, Math.round(Math.abs(d) / 360)));
    else { target = base; if (calm.matches) go(base); }
  };
  disc.addEventListener('pointerup', drop); disc.addEventListener('pointercancel', drop);
}

const knobs = () => { $('#knobs').innerHTML = btn('spin', -1, icon('right', 22), '', 'aria-label="Previous pizza"') + (calm.matches ? '' : btn('hold', '', icon(paused ? 'play' : 'pause', 20), '', `aria-label="${paused ? 'Let the pizza turn' : 'Stop the pizza turning'}"`)) + btn('spin', 1, icon('right', 22), '', 'aria-label="Next pizza"'); };

export const heroActions = {
  spin: v => { go(target + 360 * v); snd.pop(); },
  hold: () => { paused = !paused; $('#hero').classList.toggle('still', paused); knobs(); $('#b-hold-').focus(); }
};

export function drawHero() {
  knobs(); paint(); drag();
  addEventListener('load', () => { pic(1); pic(-1); }, { once: true });
  // Pizza ikut berputar saat halaman digulir.
  let y = scrollY;
  addEventListener('scroll', () => { const d = scrollY - y; y = scrollY; if (seen && turn === target && !held && !paused && !calm.matches) { drift = (drift + d * .14) % 360; paint(); } }, { passive: true });
  // Hanya bergerak selagi terlihat, supaya hemat baterai.
  new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) { last = 0; requestAnimationFrame(frame); } }).observe($('#hero'));
}
