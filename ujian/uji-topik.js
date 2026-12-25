/* Semua topik: setiap persamaan dalam skema dikira semula, dan setiap jawapan disahkan dengan cara lain. */
const M = require('../js/mate.js'), B = require('../js/bantu.js'), fs = require('fs');
[1, 2, 3].forEach(i => { if (fs.existsSync(__dirname + `/../js/tingkatan${i}.js`)) require(`../js/tingkatan${i}.js`); });
const pusing = +process.argv[2] || 60, tapis = process.argv[3];
let gagal = 0, n = 0, langkah = 0; const kira = {};
const lapor = (T, q, s) => { gagal++; const k = T.id + q.kod + s.slice(0, 12); if ((kira[k] = (kira[k] || 0) + 1) <= 2) console.log('GAGAL', T.id + q.kod, s, '|', (q.soalan || '').replace(/<svg.*?<\/svg>/g, ''), '|', q.rumus); };
const huruf = s => M.hurufDalam(M.hurai(s));
function semakLangkah(T, q, m) {
  const p = m.split(/([=≈<>≤≥:])/); if (p.includes(':')) return;
  const h = [...new Set(p.filter((_, i) => i % 2 === 0).flatMap(huruf))];
  const set = !h.length ? [{}] : q.d && h.every(x => x in q.d) ? [q.d] : q.id ? [1.7, 2.9, 4.3].map((v, i) => Object.fromEntries(h.map((x, j) => [x, v + j * 1.37 + i]))) : null;
  if (!set) return lapor(T, q, 'langkah tanpa nilai: ' + m);
  set.forEach(d => { for (let i = 1; i < p.length; i += 2) {
    const a = M.nilai(p[i - 1], d), b = M.nilai(p[i + 1], d); langkah++;
    const dp = (p[i + 1].match(/\.(\d+)\s*$/) || ['', ''])[1].length;
    const ok = p[i] === '=' ? Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a)) : p[i] === '≈' ? Math.abs(a - b) <= .5000001 * 10 ** -dp : true;
    if (!ok) lapor(T, q, `langkah ${m} (${a} vs ${b})`);
  } });
}
B.topik.forEach(T => {
  if (tapis && !T.id.startsWith(tapis)) return;
  if (!T.jana) return;
  const uji = q => { n++;
    try {
      [q.soalan, ...(q.bahagian || []), ...q.langkah.flatMap(l => [l.t || '', l.s || ''])].forEach(s => { M.teksMate(s); if (/undefined|NaN|Infinity|--/.test(s)) lapor(T, q, 'teks rosak: ' + s); });
      if (q.rumus) M.papar(q.rumus);
      if (/NaN|undefined|Infinity/.test(q.rajah)) lapor(T, q, 'rajah rosak');
      q.langkah.forEach(l => { if (l.m) { M.papar(l.m); semakLangkah(T, q, l.m); } });
      if (typeof q.semak !== 'function' || q.semak() !== true) lapor(T, q, 'jawapan ' + q.langkah[q.langkah.length - 1].t);
    } catch (e) { lapor(T, q, 'ralat ' + e.message); } };
  T.kemahiran.forEach(k => { const s = T.jana({ kod: 'S', kemahiran: [k.kod], bilangan: 50 }), u = new Set(s.map(T.cap)); if (u.size < 50) { gagal++; console.log('ULANGAN', T.id + k.kod, k.nama, u.size + '/50'); } s.forEach(uji); });
  for (let i = 0; i < pusing; i++) { const s = T.jana({ kod: 'U' + i, kemahiran: T.kemahiran.map(k => k.kod), bilangan: 50 }); if (new Set(s.map(T.cap)).size < 50) { gagal++; console.log('ULANGAN set', T.id); } s.forEach(uji); }
});
console.log(`${B.topik.length} topik, ${n} soalan, ${langkah} semakan langkah, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
