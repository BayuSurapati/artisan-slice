// Bagian "Try the app": prototipe Figma di dalam bingkai ponsel.
import { PROTOTYPE, parseFigma } from './links.js';
import { icon } from './art.js';
import { $ } from './ui.js';

const flow = i => parseFigma(PROTOTYPE.flows[i]?.url);
const phone = () => matchMedia('(max-width: 640px)').matches;
let now = -1; // alur yang sedang tampil, -1 = tautan utama

function load(i) {
  const link = flow(i) || parseFigma(PROTOTYPE.main);
  if (!link) return;
  now = i;
  const f = document.createElement('iframe');
  f.src = link.embed; f.title = 'Artisan Slice app prototype in Figma'; f.allowFullscreen = true;
  $('#screen iframe')?.remove(); $('#screen').append(f); $('#screen').classList.add('live');
  $('#openfigma').href = link.open;
  drawFlows(); f.focus();
}

function drawFlows() {
  $('#flows').innerHTML = PROTOTYPE.flows.map((f, i) => {
    const body = `<img src="/app/${f.shot}.webp" width="393" height="852" alt="" loading="lazy"><span><b>${f.title}</b>${f.text}</span>`, link = flow(i);
    return `<li>${!link ? `<div>${body}</div>` : `<a href="${link.open.replaceAll('&', '&amp;')}" target="_blank" rel="noopener" data-a="proto" data-v="${i}" class="${i === now ? 'on' : ''}">${body}${icon('right')}</a>`}</li>`;
  }).join('');
}

export const appActions = {
  // Di ponsel, prototipe dibuka langsung di Figma supaya layarnya penuh.
  proto: (v, e) => { if (phone()) return; e.preventDefault(); load(+v); }
};

// Figma memberi tepi kosong di sekeliling layar. Iframe dibuat sedikit lebih besar dari
// layar aplikasi (393 x 852), lalu diperkecil supaya layarnya pas mengisi bingkai ponsel.
const fit = new ResizeObserver(([e]) => e.target.style.setProperty('--k', e.contentRect.width / 393));

export function drawApp() {
  const link = parseFigma(PROTOTYPE.main);
  $('#app').hidden = !link; document.querySelectorAll('a[href="#app"]').forEach(a => a.hidden = !link);
  if (!link) return;
  $('#openfigma').href = $('#screen a').href = link.open;
  drawFlows();
  fit.observe($('#screen'));
}
