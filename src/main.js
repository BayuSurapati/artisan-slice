// Titik masuk: menyambungkan tombol, rute (#play), dan putaran animasi.
import './style.css';
import { gameActions, draw, tick, skipClick } from './game.js';
import { siteActions, drawSite } from './site.js';
import { heroActions, drawHero } from './hero.js';
import { appActions, drawApp } from './app.js';
import { $ } from './ui.js';

const actions = { ...siteActions, ...heroActions, ...appActions, ...gameActions };

// Setiap tombol punya data-a (nama aksi) dan data-v (nilainya).
document.addEventListener('click', e => {
  if (skipClick()) return;
  const b = e.target.closest('[data-a]');
  if (b && !b.disabled) actions[b.dataset.a]?.(b.dataset.v, e);
});

function route() {
  const play = location.hash === '#play', was = document.body.classList.contains('play');
  document.body.classList.toggle('play', play); $('#site').hidden = play; $('#game').hidden = !play;
  if (play) { draw(); window.scrollTo(0, 0); } else if (was) { $('#game').innerHTML = ''; document.getElementById(location.hash.slice(1) || 'home')?.scrollIntoView(); }
}

addEventListener('hashchange', route);
drawSite();
drawHero();
drawApp();
route();
requestAnimationFrame(tick);
