// Semua ilustrasi (ikon, bahan, pizza, pelanggan, oven) digambar sebagai SVG di sini.

// ---------- small icons (24x24, stroke = currentColor) ----------
const IC = {
  leaf: '<path d="M5 19C4 10 10 4 20 4c0 10-6 16-15 15Zm0 0 8-8"/>',
  sprout: '<path d="M12 21v-9m0 0C12 7 9 5 4 5c0 5 3 7 8 7Zm0-1c0-4 3-6 8-6 0 4-3 6-8 6Z"/>',
  moon: '<path d="M19 15.5A8 8 0 1 1 11 4a6.5 6.5 0 0 0 8 11.500Z"/>',
  nut: '<path d="M12 3c3 0 4.500 2 4.500 4.500S15 11 15.500 13s1.500 2.500 1 4.500S14.500 21 12 21s-4-1.500-4.500-3.500.5-2.500 1-4.500-1-3-1-5.500S9 3 12 3ZM4 4l16 16"/>',
  chili: '<path d="M8 6c5 0 10 5 12 13C11 19 5 14 5 9c0-2 1-3 3-3Zm0 0c0-2 1-3 3-3" fill="currentColor"/>',
  person: '<circle cx="12" cy="7.500" r="3.500"/><path d="M5 20c0-4.500 3-6.500 7-6.500s7 2 7 6.500"/>',
  clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',
  flame: '<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-3.500 2.500-4.500C9 12 10 12.500 11 12c1.500-2 0-5 1-9Z"/>',
  sound: '<path d="M4 10v4h3.500L12 18V6L7.500 10H4Zm11.500-1.500a5 5 0 0 1 0 7M18 6a8.500 8.500 0 0 1 0 12"/>',
  mute: '<path d="M4 10v4h3.500L12 18V6L7.500 10H4Zm12 0 5 5m0-5-5 5"/>',
  pause: '<path d="M8.500 5v14M15.500 5v14"/>',
  play: '<path d="M8 5v14l11-7Z"/>',
  undo: '<path d="M8 5 4 9l4 4M4 9h9.500a5.500 5.500 0 0 1 0 11H9"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  swap: '<path d="M5 9a7.500 7.500 0 0 1 13-2.500L20 9m0-5v5h-5M19 15a7.500 7.500 0 0 1-13 2.500L4 15m0 5v-5h5"/>',
  right: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  star: '<path d="m12 3 2.700 5.800 6.300.700-4.700 4.300 1.300 6.200L12 16.900 6.400 20l1.300-6.200L3 9.500l6.300-.700Z"/>'
};
export const icon = (n, s = 20, extra = '') =>
  `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${IC[n]}</svg>`;

// ---------- one piece of each ingredient, centred on 0,0, about 26 wide ----------
const PIECE = {
  threecup: '<path d="M-13-1C-12-10-2-13 6-10s10 9 6 15-13 9-19 5-7-6-6-11Z" fill="#4E1C0B"/><path d="M-11-3C-9-10-1-11 5-8s7 7 4 11-9 5-14 3-7-5-6-9Z" fill="#A5441C"/><path d="M-6-5c3-3 7-3 10-1" stroke="#F2A268" stroke-width="2.400" stroke-linecap="round" fill="none"/><path d="M-2 9c3-3 7-3 9-1-2 3-6 4-9 1Z" fill="#F4DDA6" stroke="#C99A4C"/>',
  blue: '<path d="M-12 2C-12-8-3-11 5-9s9 8 6 13-10 7-15 6-8-4-8-8Z" fill="#E6DFC2"/><path d="M-10 0C-9-7-2-9 4-7s7 6 5 9-9 4-13 3-6-2-6-5Z" fill="#FFF9E4"/><g fill="#5B8099"><circle cx="-4" cy="-2" r="2.400"/><circle cx="4" cy="-3" r="1.800"/><circle cx="1" cy="3" r="2.200"/></g>',
  grated: '<g stroke-linecap="round" stroke-width="3.200" stroke="#E0A92E"><path d="M-11-4-2-8M-8 5 3 1M2-4l9 3M0 9l9-4"/></g><g stroke-linecap="round" stroke-width="1.800" stroke="#FFE48C"><path d="M-11-5-2-9M-8 4 3 0M2-5l9 3M0 8l9-4"/></g>',
  sprinkles: '<g stroke="#2E150B" stroke-width="3.400" stroke-linecap="round"><path d="M-12-6-7-9M-3-11l5 2M8-8l3 5M-9 2l5 2M1-2l5-2M9 4l-3 5M-3 9l5 1M-12 9l3-3"/></g><g stroke="#7A4326" stroke-width="1" stroke-linecap="round"><path d="M-12-7-8-9M2-3l3-1M-8 2l3 1"/></g>',
  nuts: '<g fill="#E7B66C" stroke="#A8702B" stroke-width="1.500"><path d="M-12-3c0-5 7-6 8-2s-8 6-8 2Z"/><path d="M0-7c3-4 9-1 7 2s-9 2-7-2Z"/><path d="M-5 7c1-5 8-4 8 0s-9 4-8 0Z"/><path d="M6 5c2-3 7-1 6 2s-8 1-6-2Z"/></g>',
  rendang: '<path d="M-14-2-8-11 3-9 13-12 15 0 9 11-3 9-12 12Z" fill="#43200F" stroke="#43200F" stroke-width="2" stroke-linejoin="round"/><path d="M-13-3-8-11 3-9 12-12 14-3 6 4-4 2-11 5Z" fill="#8F4B25" stroke="#8F4B25" stroke-width="2" stroke-linejoin="round"/><path d="M-10-3-4-8M-5 0 2-6M2 1 10-8" stroke="#CB8450" stroke-width="2" stroke-linecap="round"/><path d="M-7 8-2 5M4 8 9 4" stroke="#74391D" stroke-width="2" stroke-linecap="round"/><path d="m4-3 6 2" stroke="#6FAE45" stroke-width="2.500" stroke-linecap="round"/>',
  chicken: '<path d="M-15 9 15-9" stroke="#C99A5B" stroke-width="2.400" stroke-linecap="round"/><path d="M-10-1C-7-9 3-12 9-8s3 10-3 13-13 3-16-6Z" fill="#B96A22"/><path d="M-8-2C-5-8 3-10 7-7s2 7-3 9-10 2-12-4Z" fill="#E09A3E"/><path d="m-4-6 4 8M1-8l4 8" stroke="#6E3510" stroke-width="2" stroke-linecap="round"/>',
  tempe: '<rect x="-11" y="-9" width="22" height="19" rx="3" fill="#A8712C"/><rect x="-11" y="-11" width="22" height="18" rx="3" fill="#E6BE7A"/><g fill="#F8E3B4"><ellipse cx="-5" cy="-6" rx="3" ry="2"/><ellipse cx="4" cy="-5" rx="3" ry="2.200"/><ellipse cx="-3" cy="1" rx="3" ry="2.200"/><ellipse cx="6" cy="2" rx="2.600" ry="2"/></g>',
  tofu: '<path d="M-10-6 2-11l10 6v11L0 12l-10-6Z" fill="#C98322"/><path d="M-10-6 2-11l10 6L0 0Z" fill="#FFF3CF"/><path d="M-10-6 0 0v12l-10-6Z" fill="#EBB04C"/>',
  tuna: '<path d="M-13 2C-9-8 2-11 12-6 9 4-3 9-13 2Z" fill="#B4573A"/><path d="M-10 1C-6-7 2-9 9-5 5 2-3 5-10 1Z" fill="#E59C7B"/><path d="M-6 0c2-3 4-5 6-6M0 1c2-2 4-4 5-6" stroke="#FFD2BC" stroke-width="1.600" stroke-linecap="round"/>',
  pepperoni: '<circle r="13" fill="#7E1D12"/><circle r="11" cy="-1" fill="#C9371F"/><g fill="#EE7A56"><circle cx="-4" cy="-5" r="2"/><circle cx="5" cy="-2" r="1.700"/><circle cx="-2" cy="4" r="1.900"/><circle cx="4" cy="5" r="1.200"/></g>',
  pork: '<rect x="-13" y="-8" width="26" height="17" rx="5" fill="#6B2F14"/><rect x="-13" y="-9" width="26" height="6" rx="3" fill="#A8481F"/><rect x="-13" y="-4" width="26" height="4" fill="#F6D3AC"/><path d="M-8-7H2" stroke="#E08A55" stroke-width="1.600" stroke-linecap="round"/>',
  eggplant: '<ellipse rx="14" ry="10.500" fill="#4A1F52"/><ellipse rx="11" ry="7.700" cy="-1" fill="#E7B07A"/><path d="M-9-2c3-4 7-5 11-4s6 3 7 5c-4 3-8 1-11 3s-6 0-7-4Z" fill="#CC2E1C"/><path d="M-4-3h4M3 0h3" stroke="#FFB39A" stroke-width="1.600" stroke-linecap="round"/>',
  basil: '<path d="M-13 5C-11-7 1-13 13-9 11 4 0 11-13 5Z" fill="#23602B"/><path d="M-13 5C-9-5 1-11 13-9 5-3-3 1-13 5Z" fill="#4B9A3E"/><path d="M-12 5 10-7" stroke="#1B4A21" stroke-width="1.300"/>',
  corn: '<g stroke="#C98500" stroke-width="1"><ellipse cx="-6" cy="-4" rx="5" ry="4" fill="#FFD43B"/><ellipse cx="5" cy="-6" rx="4.600" ry="4" fill="#FFC21A"/><ellipse cx="0" cy="4" rx="5" ry="4.200" fill="#FFDF66"/><ellipse cx="9" cy="4" rx="4" ry="3.500" fill="#FFD43B"/></g>',
  mushroom: '<path d="M-13 0C-13-14 13-14 13 0c0 4-5 4-8 3l2 8c-3 3-11 3-14 0l2-8c-3 1-8 1-8-3Z" fill="#8D6748"/><path d="M-10-1C-9-10 9-10 10-1c-3 2-5 0-7 1l2 9c-2 2-8 2-10 0l2-9c-2-1-4 1-7-1Z" fill="#F1DFC6"/><path d="M-6-1c2-3 10-3 12 0" stroke="#A9835F" stroke-width="1.800" fill="none"/>',
  egg: '<ellipse rx="13" ry="10.500" fill="#D9CDB6"/><ellipse rx="12" ry="9.500" cy="-1" fill="#FFFFFF"/><circle r="6" cy="-1" fill="#F49F0C"/><circle cx="-2" cy="-3" r="1.800" fill="#FFDD80"/>',
  beans: '<g stroke-linecap="round" fill="none"><path d="M-12 4C-5-3 4-5 12-4" stroke="#2F6E2B" stroke-width="5"/><path d="M-12 3C-5-4 4-6 12-5" stroke="#76B94A" stroke-width="2.600"/><path d="M-8 10C-2 5 5 3 11 5" stroke="#2F6E2B" stroke-width="4.500"/><path d="M-8 9C-2 4 5 2 11 4" stroke="#8CCB5B" stroke-width="2.200"/></g>',
  greens: '<path d="M-12 3c-2-6 4-6 5-10 5 1 4-3 9-1 0 4 7 3 9 8-3 2 0 6-5 8-4-2-6 2-9 0-4 1-8-1-9-5Z" fill="#5C6E1C"/><path d="M-9 2c1-4 5-4 6-7 4 1 8 2 11 6-4 3-11 5-17 1Z" fill="#A2AF3C"/><path d="M-7 2 7 0" stroke="#E3E29A" stroke-width="1.600"/>',
  matah: '<g fill="none" stroke-width="2.600"><circle cx="-5" cy="-3" r="6" stroke="#B23A6F"/><circle cx="-5" cy="-3" r="3" stroke="#F6C7DA" stroke-width="1.800"/><circle cx="6" cy="4" r="5" stroke="#C5558A"/></g><path d="M2-9c4-1 7 1 9 4" stroke="#D9261C" stroke-width="3.400" stroke-linecap="round" fill="none"/><path d="M-10 8c4 0 6 0 9 2" stroke="#7FB545" stroke-width="3" stroke-linecap="round" fill="none"/>',
  chili: '<path d="M-12-5C-4-8 8-4 12 8 2 8-9 4-12-5Z" fill="#8F130D"/><path d="M-11-5C-4-7 6-4 11 6 2 5-7 2-11-5Z" fill="#E5301F"/><path d="M-12-5c-1-2-1-4 1-6" stroke="#2F6E2B" stroke-width="3" stroke-linecap="round"/><path d="M-5-4c4 0 7 2 9 4" stroke="#FF9A87" stroke-width="1.500" stroke-linecap="round" fill="none"/>',
  shallots: '<g fill="none" stroke-linecap="round"><path d="M-10 3a6 6 0 1 1 9 3" stroke="#8A4312" stroke-width="3.600"/><path d="M-10 2a6 6 0 1 1 9 3" stroke="#DE8F34" stroke-width="2"/><path d="M1-6a6 6 0 1 1 2 11" stroke="#8A4312" stroke-width="3.600"/><path d="M1-7a6 6 0 1 1 2 11" stroke="#F0AC4E" stroke-width="2"/></g>'
};
const JAR = { // sauces, cheeses and drizzles as pantry icons
  tomato: ['#D9402A', '#F07A5F'], sambal: ['#A81E12', '#E2512F'], peanut: ['#C07A32', '#E9B06A'], garlic: ['#EFE3C2', '#FFFDF3'],
  milk: ['#F3E2B8', '#FFF9E6'], kecap: ['#2C130B', '#6B3A22'], oil: ['#D8430F', '#FF9145']
};
export function ingIcon(id, s = 48) {
  let g;
  if (JAR[id]) {
    const [a, b] = JAR[id], bottle = id === 'kecap' || id === 'oil';
    g = bottle
      ? `<path d="M-5-17H5v8c6 3 7 7 7 12v12c0 3-2 4-4 4H-8c-2 0-4-1-4-4V3c0-5 1-9 7-12Z" fill="${a}" stroke="#171717" stroke-width="2"/><path d="M-7 3c0-4 1-6 4-8" stroke="${b}" stroke-width="3" stroke-linecap="round" fill="none"/><rect x="-6" y="-20" width="12" height="6" rx="2" fill="#FFC201" stroke="#171717" stroke-width="2"/><rect x="-8" y="5" width="16" height="8" rx="2" fill="#FFFDF8"/>`
      : `<ellipse cy="5" rx="19" ry="14" fill="#651F1F" stroke="#171717" stroke-width="2"/><ellipse cy="-1" rx="19" ry="12" fill="#FFFDF8" stroke="#171717" stroke-width="2"/><ellipse cy="0" rx="14.500" ry="8" fill="${a}"/><path d="M-9-1c3-4 8-5 12-4" stroke="${b}" stroke-width="3" stroke-linecap="round" fill="none"/>`;
  } else if (id === 'mozz' || id === 'vcheese') {
    const c = id === 'mozz' ? ['#FFF6DC', '#EBD9A8'] : ['#F9E6A2', '#DDBE5E'];
    g = `<path d="M-17 7c0-14 9-20 18-20s17 7 17 18c0 9-7 12-18 12S-17 14-17 7Z" fill="${c[1]}" stroke="#171717" stroke-width="2"/><path d="M-14 4c1-10 8-14 15-14s13 5 13 12-6 8-14 8-15 0-14-6Z" fill="${c[0]}"/>` +
      (id === 'vcheese' ? '<path d="M-6 6C-6-3 1-7 9-7 9 2 3 8-6 6Zm0 0 8-7" fill="#4B9A3E" stroke="#23602B" stroke-width="1.500"/>' : '');
  } else if (id === 'nocheese') g = '<circle r="15" fill="none" stroke="#171717" stroke-width="2" stroke-dasharray="4 4"/><path d="m-7-7 14 14" stroke="#171717" stroke-width="2.500" stroke-linecap="round"/>';
  else g = `<g transform="translate(-6 5) scale(1.050)">${PIECE[id]}</g><g transform="translate(8 -8) rotate(35) scale(.8)">${PIECE[id]}</g>`;
  return `<svg width="${s}" height="${s}" viewBox="-24 -24 48 48" aria-hidden="true">${g}</svg>`;
}

// ---------- pizza ----------
const seeded = s => () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
// 6 groups of 5 spots in the right half; each group is spread out so toppings never clump.
const SPOTS = (() => {
  const r = seeded(29), all = [];
  for (let g = 0; g < 6; g++) {
    const mine = [];
    for (let i = 0; i < 5; i++) {
      let best = null, bd = -1;
      for (let k = 0; k < 240; k++) {
        const a = (r() - .5) * Math.PI, d = Math.sqrt(r()) * 93, x = Math.cos(a) * d, y = Math.sin(a) * d;
        if (x < 15) continue;
        const dd = p => Math.hypot(p.x - x, p.y - y);
        const m = Math.min(60, ...all.map(dd), ...mine.map(p => dd(p) * .55));
        if (m > bd) { bd = m; best = { x, y, a: r() * 360 }; }
      }
      mine.push(best);
    }
    all.push(...mine);
  }
  return all;
})();
const BLOBS = (() => { // melted cheese shapes, right half
  const r = seeded(8), out = [];
  for (let i = 0; i < 9; i++) {
    const a = -1.350 + i * .34, d = i % 2 ? 76 : 40, x = Math.max(20, Math.cos(a) * d), y = Math.sin(a) * d, R = 15 + r() * 8;
    let p = '';
    const n = 7, pt = [...Array(n)].map((_, k) => { const t = k / n * 6.283, q = R * (.75 + r() * .45); return [x + Math.cos(t) * q, y + Math.sin(t) * q]; });
    pt.forEach((c, k) => { const nx = pt[(k + 1) % n], m = [(c[0] + nx[0]) / 2, (c[1] + nx[1]) / 2]; p += (k ? 'Q' + c.map(v => v.toFixed(1)) + ' ' : 'M' + [(pt[n - 1][0] + c[0]) / 2, (pt[n - 1][1] + c[1]) / 2].map(v => v.toFixed(1)) + 'Q' + c.map(v => v.toFixed(1)) + ' ') + m.map(v => v.toFixed(1)); });
    out.push(p + 'Z');
  }
  return out;
})();
const SAUCE = { tomato: ['#D2452B', '#B7331C'], sambal: ['#AE2214', '#86150B'], peanut: ['#C98A45', '#A86C2C'], garlic: ['#F4E8C8', '#DFCD9F'], milk: ['#F8E6B6', '#E3C98A'] };
const CRUST = (() => { // hand-stretched edge, so it is never a perfect circle
  const n = 26, r = seeded(5), pt = [...Array(n)].map((_, k) => { const t = k / n * 6.283, q = 131 + r() * 8; return [Math.cos(t) * q, Math.sin(t) * q]; });
  return pt.map((c, k) => { const nx = pt[(k + 1) % n], pv = pt[(k + n - 1) % n], f = v => v.toFixed(1); return (k ? '' : `M${f((pv[0] + c[0]) / 2)} ${f((pv[1] + c[1]) / 2)}`) + `Q${f(c[0])} ${f(c[1])} ${f((c[0] + nx[0]) / 2)} ${f((c[1] + nx[1]) / 2)}`; }).join('') + 'Z';
})();
// p = {L:{sauce,cheese,tops:[{id,s}]}, R:{...}}; o = {heat, fresh, ring, split}
export function pizza(p, o = {}) {
  const heat = o.heat ?? 64, r = seeded(12);
  const half = (h, sx) => {
    let g = '';
    if (h.sauce) g += `<path d="M0-108A108 108 0 0 1 0 108Z" fill="${SAUCE[h.sauce][0]}"/><path d="M0-108A108 108 0 0 1 0 108V100A100 100 0 0 0 0-100Z" fill="${SAUCE[h.sauce][1]}"/>`;
    if (h.cheese && h.cheese !== 'nocheese') {
      const c = h.cheese === 'mozz' ? ['#FFF3D2', '#F2D48E'] : ['#F7DC86', '#DDB548'];
      g += BLOBS.map(b => `<path d="${b}" fill="${c[1]}" transform="translate(1 3)"/><path d="${b}" fill="${c[0]}"/>`).join('');
    }
    g = `<g transform="scale(${sx} 1)">${g}</g>`;
    for (const t of h.tops) {
      const pop = o.fresh === t.id ? ' class="drop"' : '';
      if (t.id === 'kecap' || t.id === 'oil') {
        const c = t.id === 'kecap' ? '#2C130B' : '#F0560F', off = t.id === 'oil' ? 14 : 0;
        g += `<path${pop ? ' class="pour"' : ''} pathLength="1" d="M12 ${-88 + off}C40 ${-92 + off} 60 ${-72 + off} 50 ${-60 + off}S14 ${-52 + off} 14 ${-38 + off} 86 ${-34 + off} 86 ${-18 + off} 16 ${-8 + off} 16 ${6 + off} 84 ${10 + off} 80 ${26 + off} 16 ${34 + off} 18 ${48 + off} 58 ${48 + off} 50 ${64 + off} 22 ${72 + off} 14 ${74 + off}" transform="scale(${sx} 1)" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" opacity=".92"/>`;
      } else for (let i = 0; i < 5; i++) {
        const q = SPOTS[t.s * 5 + i];
        g += `<g transform="translate(${(q.x * sx).toFixed(1)} ${q.y.toFixed(1)}) rotate(${q.a | 0})"><g${pop} style="animation-delay:${i * 45}ms">${PIECE[t.id]}</g></g>`;
      }
    }
    return g;
  };
  let char = '';
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + r() * .3, d = 122 + r() * 8; char += `<ellipse cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" rx="${(4 + r() * 5).toFixed(1)}" ry="${(3 + r() * 3).toFixed(1)}" transform="rotate(${(a * 57.300 + 90) | 0} ${(Math.cos(a) * d).toFixed(1)} ${(Math.sin(a) * d).toFixed(1)})"/>`; }
  const b = bakeLook(heat);
  return `<svg class="pizza" viewBox="-160 -160 320 320" aria-hidden="true">` +
    (o.ring ? '<circle r="158" fill="#651F1F"/><circle r="146" fill="#7d2b2b"/>' : '') +
    `<path d="${CRUST}" fill="#B9813B" transform="translate(0 5)"/><path d="${CRUST}" fill="#F6DDA9"/>` +
    `<g class="b1" opacity="${b[0]}"><path d="${CRUST}" fill="#E2A047"/><path d="M-118-40A125 125 0 0 1 30-120" stroke="#F4C679" stroke-width="7" stroke-linecap="round" fill="none"/><g fill="#8E4A1B" opacity=".6">${char}</g></g>` +
    `<circle r="112" fill="#EBC584"/>` + half(p.L, -1) + half(p.R, 1) +
    `<g class="b2" opacity="${b[1]}"><path d="${CRUST}" fill="#2A1207"/></g>` +
    (o.split ? '<path d="M0-134V134" stroke="#FFFDF8" stroke-width="4" stroke-dasharray="9 8" stroke-linecap="round"/>' : '') + '</svg>';
}
export const bakeLook = h => [Math.min(1, Math.max(0, (h - 15) / 45)).toFixed(2), Math.min(.72, Math.max(0, (h - 72) / 38)).toFixed(2)];

// ---------- customers ----------
const FOLK = {
  Dimas:   { skin: '#C98A5B', shade: '#B07345', hair: 'short', hc: '#1E1512', top: '#2F6F8F', extra: 'strap' },
  Mia:     { skin: '#F2C9A1', shade: '#DDAA7D', hair: 'pigtails', hc: '#6B3A1E', top: '#E4572E' },
  Lukas:   { skin: '#F4CDB0', shade: '#E0AE8B', hair: 'beard', hc: '#B5622A', top: '#4F7A3A' },
  'Yu-Chen': { skin: '#EFC79B', shade: '#D9A875', hair: 'bob', hc: '#17131A', top: '#F49F0C', extra: 'glasses' },
  Sari:    { skin: '#D39A69', shade: '#BB814F', hair: 'hijab', hc: '#1F7A74', top: '#155B57' },
  Tom:     { skin: '#8A5836', shade: '#734527', hair: 'curly', hc: '#19110E', top: '#D9402A' },
  'Mei-Ling': { skin: '#F1CCA4', shade: '#DBAB7C', hair: 'bun', hc: '#221A1C', top: '#8D3B6B' },
  'Oma Ratih': { skin: '#C78E62', shade: '#AE7549', hair: 'bun', hc: '#D8D3CC', top: '#651F1F', extra: 'glasses' },
  Priya:   { skin: '#A86F45', shade: '#925B34', hair: 'long', hc: '#1A1214', top: '#3D5AA8' },
  Arif:    { skin: '#B87C4E', shade: '#9F663A', hair: 'cap', hc: '#1C1411', top: '#171717' },
  'Chef Ayu': { skin: '#CC9362', shade: '#B47A4A', hair: 'chef', hc: '#1E1512', top: '#FFFDF8' }
};
export function person(name, mood = 'ok') {
  const c = FOLK[name], h = c.hc;
  const cap = `<path d="M58 84C54 48 74 32 100 32s46 16 42 52c-6-6-8-14-10-20-14 6-36 6-50-4-6 6-16 12-24 24Z" fill="${h}"/>`;
  const back = {
    bob: `<path d="M50 78c0-32 22-50 50-50s50 18 50 50v44c0 10-14 12-20 8H70c-6 4-20 2-20-8Z" fill="${h}"/>`,
    long: `<path d="M50 78c0-32 22-50 50-50s50 18 50 50c0 30 8 60 12 84H38c4-24 12-54 12-84Z" fill="${h}"/>`,
    pigtails: `<circle cx="44" cy="102" r="19" fill="${h}"/><circle cx="156" cy="102" r="19" fill="${h}"/><circle cx="54" cy="90" r="6" fill="#FFC201"/><circle cx="146" cy="90" r="6" fill="#FFC201"/>`,
    bun: `<circle cx="100" cy="24" r="19" fill="${h}"/>`,
    curly: [[60, 62], [70, 42], [90, 30], [112, 30], [131, 42], [141, 62], [56, 82], [144, 82]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="19" fill="${h}"/>`).join('')
  }[c.hair] || '';
  const front = {
    short: cap, bun: cap, pigtails: cap, beard: `<path d="M60 88c0 36 16 50 40 50s40-14 40-50c-6 14-14 18-22 16-12-4-24-4-36 0-8 2-16-2-22-16Z" fill="${h}"/>` + cap,
    bob: `<path d="M58 84C54 48 74 34 100 34s46 14 42 50c-4-4-6-8-7-12H65c-1 4-3 8-7 12Z" fill="${h}"/>`,
    long: `<path d="M58 92C52 50 74 32 100 32s48 18 42 60c-8-12-20-26-42-40-10 18-28 26-42 40Z" fill="${h}"/>`,
    curly: `<path d="M60 78C58 50 78 40 100 40s42 10 40 38c-10-10-22-16-40-16s-30 6-40 16Z" fill="${h}"/>`,
    cap: `<path d="M58 80h84v-8H58Z" fill="${h}"/><path d="M56 70C56 42 76 30 100 30s44 12 44 40Z" fill="#FFC201" stroke="#171717" stroke-width="3"/><path d="M52 70h70c18 0 34 2 40 10H60c-6 0-10-4-8-10Z" fill="#F49F0C" stroke="#171717" stroke-width="3"/>`,
    chef: `<path d="M58 78h84v-8H58Z" fill="${h}"/><path d="M62 68V50c-20-4-16-34 6-32 8-18 56-18 64 0 22-2 26 28 6 32v18Z" fill="#FFFDF8" stroke="#171717" stroke-width="3"/><path d="M62 58h76" stroke="#171717" stroke-width="3"/>`
  }[c.hair] || '';
  const hij = c.hair === 'hijab';
  const mouth = { happy: '<path d="M84 108c4 14 28 14 32 0Z" fill="#6B1717"/><path d="M88 109h24" stroke="#fff" stroke-width="4"/>', ok: '<path d="M88 111c6 6 18 6 24 0" stroke="#6B1717" stroke-width="3.500" stroke-linecap="round" fill="none"/>', wait: '<path d="M88 114h24" stroke="#6B1717" stroke-width="3.500" stroke-linecap="round"/>', sad: '<path d="M87 117c5-9 21-9 26 0" stroke="#6B1717" stroke-width="3.500" stroke-linecap="round" fill="none"/>' }[mood];
  const brow = mood === 'sad' ? '<path d="m76 78 12-5M124 78l-12-5"/>' : mood === 'wait' ? '<path d="m76 74 13 3M124 74l-13 3"/>' : '<path d="M76 77c4-4 8-4 12-2M112 75c4-2 8-2 12 2"/>';
  const eyes = mood === 'happy' ? '<path d="M77 92c3-6 9-6 12 0M111 92c3-6 9-6 12 0" stroke="#171717" stroke-width="3.500" stroke-linecap="round" fill="none"/>' : '<g class="blink"><circle cx="83" cy="91" r="4.500" fill="#171717"/><circle cx="117" cy="91" r="4.500" fill="#171717"/></g>';
  return `<svg class="folk" viewBox="0 0 200 200" aria-hidden="true">` + back +
    `<path d="M14 204c0-40 26-56 62-60h48c36 4 62 20 62 60Z" fill="${c.top}" stroke="#171717" stroke-width="3"/>` +
    (c.extra === 'strap' ? '<path d="M56 148 138 204" stroke="#FFC201" stroke-width="9"/>' : '') +
    (c.hair === 'chef' ? '<path d="M80 146l20 22 20-22v-8H80Z" fill="#D9402A" stroke="#171717" stroke-width="3"/>' : '') +
    (hij ? `<path d="M46 86c0-38 24-58 54-58s54 20 54 58c0 26 8 44 12 62-20 18-112 20-132 0 4-18 12-36 12-62Z" fill="${h}" stroke="#171717" stroke-width="3"/><path d="M60 134c24 22 60 18 86-4" stroke="#155B57" stroke-width="5" fill="none" stroke-linecap="round"/>`
      : `<path d="M84 122h32v24c-6 12-26 12-32 0Z" fill="${c.shade}"/><circle cx="59" cy="92" r="9" fill="${c.shade}"/><circle cx="141" cy="92" r="9" fill="${c.shade}"/>`) +
    `<path d="M${hij ? '66 84c0-24 14-36 34-36s34 12 34 36c0 26-14 44-34 44S66 110 66 84' : '60 84c0-28 16-42 40-42s40 14 40 42c0 30-18 50-40 50S60 114 60 84'}Z" fill="${c.skin}"/>` +
    `<g fill="#E4572E" opacity=".28"><circle cx="75" cy="104" r="7"/><circle cx="125" cy="104" r="7"/></g>` + front +
    `<g stroke="#2a1a14" stroke-width="3.500" stroke-linecap="round" fill="none">${brow}</g>` + eyes +
    `<path d="M100 94c-3 5-4 8 1 8" stroke="${c.shade}" stroke-width="3" stroke-linecap="round" fill="none"/>` + mouth +
    (c.extra === 'glasses' ? '<g fill="none" stroke="#171717" stroke-width="3"><circle cx="83" cy="91" r="12"/><circle cx="117" cy="91" r="12"/><path d="M95 90h10"/></g>' : '') + '</svg>';
}

// ---------- wood-fired oven; the pizza sits in its mouth ----------
export const ovenArt = () => {
  let bricks = '';
  for (let i = 0; i < 9; i++) { const a = Math.PI + (i + .5) / 9 * Math.PI, f = v => v.toFixed(1), P = (r, d) => f(250 + Math.cos(a + d) * r) + ' ' + f(262 + Math.sin(a + d) * r * .94); bricks += `<path d="M${P(158, -.160)}L${P(196, -.160)}A196 184 0 0 1 ${P(196, .160)}L${P(158, .160)}A158 148 0 0 0 ${P(158, -.160)}Z" fill="${i % 2 ? '#C4552F' : '#D96C3F'}" stroke="#171717" stroke-width="3"/>`; }
  return `<svg class="oven" viewBox="0 0 500 340" aria-hidden="true"><path d="M338 70V8h52v96Z" fill="#8E3420" stroke="#171717" stroke-width="3"/><rect x="330" y="2" width="68" height="16" rx="4" fill="#651F1F" stroke="#171717" stroke-width="3"/>` +
    `<path d="M22 270C22 120 120 36 250 36s228 84 228 234Z" fill="#F49F0C" stroke="#171717" stroke-width="3"/><path d="M400 100c44 44 66 100 66 168h-44c4-70-4-124-22-168Z" fill="#D5830A"/><path d="M58 210c10-58 42-102 88-128" stroke="#FFD27A" stroke-width="10" stroke-linecap="round" fill="none"/>` + bricks +
    `<path d="M92 270C92 172 158 114 250 114s158 58 158 156Z" fill="#2B0F08" stroke="#171717" stroke-width="3"/><path d="M124 270c0-76 50-120 126-120s126 44 126 120Z" fill="#541A0C"/>` +
    `<g class="fl"><path d="M128 268c-8-34 14-44 14-76 22 14 24 36 22 50 6-6 8-12 8-18 18 18 14 34 8 44Z" fill="#E8431F"/><path d="M142 268c-4-18 6-24 8-40 14 12 18 26 14 40Z" fill="#FFC201"/></g><g class="fl f2"><path d="M320 268c-10-24 4-34 6-62 20 12 26 30 26 42 4-4 6-8 6-14 16 14 14 26 8 34Z" fill="#E8431F"/><path d="M332 268c-4-14 4-20 6-34 12 10 16 22 12 34Z" fill="#FFC201"/></g>` +
    `<rect x="0" y="266" width="500" height="26" rx="6" fill="#651F1F" stroke="#171717" stroke-width="3"/><path d="M26 292h448v50H26Z" fill="#B0492A" stroke="#171717" stroke-width="3"/></svg>`;
};
