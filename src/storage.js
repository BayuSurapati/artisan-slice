// Simpan skor terbaik dan pengaturan suara di browser pemain.
export const mem = { get(k, d) { try { return JSON.parse(localStorage.getItem('as-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('as-' + k, JSON.stringify(v)); } catch {} } };
