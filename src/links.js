// ============ TAUTAN PROTOTIPE FIGMA: ubah di sini saja ============
// Di Figma: buka prototipe (Present) → Share prototype → pilih "Anyone" → Copy link.
// Tempel tautannya apa adanya di antara tanda kutip.
export const PROTOTYPE = {
  main: 'https://www.figma.com/proto/EhUR2BzFvDbNpl867pewha/Pizza-NFU?page-id=80%3A12&node-id=173-3772&starting-point-node-id=173%3A3772',

  // Tiap alur boleh punya tautan sendiri (buka alurnya di Present, lalu Copy link).
  // Kalau url dikosongkan, alurnya tetap tampil sebagai keterangan, tetapi tidak bisa diklik.
  flows: [
    { title: 'Find your pizza', text: 'Search, filter by diet and spice, and read the story behind each pizza.', shot: 'home',
      url: 'https://www.figma.com/proto/EhUR2BzFvDbNpl867pewha/Pizza-NFU?node-id=180-4961&starting-point-node-id=180%3A4961' },
    { title: 'Build it half and half', text: 'Medium for three people: one vegetarian half, one meat half.', shot: 'builder',
      url: 'https://www.figma.com/proto/EhUR2BzFvDbNpl867pewha/Pizza-NFU?node-id=200-20323&starting-point-node-id=200%3A20323' },
    { title: 'Follow it to your door', text: 'Watch the order move from dough to oven, box and rider.', shot: 'tracker',
      url: 'https://www.figma.com/proto/EhUR2BzFvDbNpl867pewha/Pizza-NFU?node-id=233-10559&starting-point-node-id=233%3A10559' }
  ]
};

// Mengubah tautan Figma biasa menjadi tautan untuk ditampilkan di dalam halaman.
// Lihat https://developers.figma.com/docs/embeds/embed-figma-prototype/
export function parseFigma(link) {
  let u;
  try { u = new URL(link.replaceAll('&amp;', '&')); } catch { return null; }
  const m = /(^|\.)figma\.com$/.test(u.hostname) && u.pathname.match(/^\/(?:proto|design|file)\/([\w-]+)(\/[^/]*)?/);
  if (!m) return null;
  const keep = new URLSearchParams();
  for (const k of ['page-id', 'node-id', 'starting-point-node-id']) if (u.searchParams.get(k)) keep.set(k, u.searchParams.get(k));
  // Figma mengganti node-id di alamat setiap kali layar berpindah, jadi tautan yang disalin di
  // tengah jalan akan melewati splash. Kalau titik awal alurnya diketahui, selalu mulai dari sana.
  const start = keep.get('starting-point-node-id');
  if (start) keep.set('node-id', start.replace(':', '-'));
  const open = new URL(`https://www.figma.com/proto/${m[1]}${m[2] || ''}`), embed = new URL(`https://embed.figma.com/proto/${m[1]}${m[2] || ''}`);
  open.search = embed.search = keep;
  for (const [k, v] of Object.entries({ 'embed-host': 'artisan-slice', 'device-frame': 'false', footer: 'false', 'viewport-controls': 'false', scaling: 'scale-down-width' })) embed.searchParams.set(k, v);
  return { open: open.href, embed: embed.href };
}
