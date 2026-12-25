/* Jalankan: node ujian/uji.js
   Selesaikan semula setiap soalan secara bebas dengan nilai rawak, bukan dengan membaca skema. */
var M = require('../js/mate.js'), T = require('../js/rumus-algebra.js');
var gagal = 0, n = 0, langkah = 0, ulang = 0;
function sama(a, b) { return Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a), Math.abs(b)); }
function salah(q, s) { if (gagal++ < 15) console.log('GAGAL', s, JSON.stringify(q)); }
for (var b = 0; b < 400; b++) {
  var set = T.jana({ kod: 'U' + b, kemahiran: ['A', 'B', 'C', 'D', 'E', 'F', 'G'], bilangan: 50 }), ada = {};
  if (set.length !== 50) salah({}, 'bilangan');
  set.forEach(function (q) {
    n++;
    if (ada[T.cap(q)]) ulang++; ada[T.cap(q)] = 1;
    // Titik rawak yang memenuhi rumus asal
    for (var u = 0; u < 4; u++) {
      var d = {}, bel = q.rumus.split('=');
      M.hurufDalam(bel[1]).forEach(function (h) { d[h] = 10 + Math.random() * 20; });
      d[bel[0].trim()] = M.nilai(bel[1], d);
      var sah = true;
      q.langkah.forEach(function (l) {
        if (!l.m || /=\s*-?\d+$/.test(l.m) && q.nilai) return;
        var p = l.m.split('='), k = M.nilai(p[0], d), r = M.nilai(p[1], d);
        if (Object.values(d).some(function (v) { return !isFinite(v); })) return;
        // Punca kuasa dua hanya sah pada cabang bukan negatif
        if (!sama(k, r)) sah = false; langkah++;
      });
      if (!sah) { salah(q, 'langkah'); break; }
    }
    // Soalan bernilai: nilai mesti memenuhi rumus asal
    if (q.nilai) {
      var a = {}; Object.keys(q.nilai).forEach(function (k) { a[k] = q.nilai[k]; });
      a[q.x] = +q.jawapan.split('=')[1];
      var g = q.rumus.split('=');
      if (!sama(M.nilai(g[0], a), M.nilai(g[1], a))) salah(q, 'nilai');
      if (Object.values(a).some(function (v) { return v !== Math.round(v); })) salah(q, 'bukan integer');
    } else {
      var kanan = q.jawapan.split('=');
      if (kanan[0].trim() !== q.x || M.hurufDalam(kanan[1]).indexOf(q.x) >= 0) salah(q, 'perkara rumus');
    }
  });
}
var s1 = JSON.stringify(T.jana({ kod: 'AB12C', kemahiran: ['A', 'E'], bilangan: 20 })), s2 = JSON.stringify(T.jana({ kod: 'AB12C', kemahiran: ['A', 'E'], bilangan: 20 }));
if (s1 !== s2) salah({}, 'kod set tidak konsisten');
T.kemahiran.forEach(function (k) { var s = T.jana({ kod: 'S', kemahiran: [k.kod], bilangan: 50 }), a = {}, r = 0; s.forEach(function (q) { var c = T.cap(q); if (a[c]) r++; a[c] = 1; }); console.log(k.kod + ': 50 soalan, ulangan ' + r); });
console.log(n + ' soalan, ' + langkah + ' semakan langkah, ' + ulang + ' ulangan, ' + gagal + ' gagal');
process.exit(gagal ? 1 : 0);
