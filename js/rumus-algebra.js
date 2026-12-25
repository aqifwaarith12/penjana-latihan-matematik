/* Topik: Rumus Algebra (Tingkatan 2).
   Setiap templat: rumus r, dan langkah [persamaan, sebab] sehingga x menjadi perkara rumus.
   Huruf: x = perkara baharu, y = perkara asal, a & b = pemboleh ubah lain.
   K, M, N ialah nombor yang dipilih secara rawak. */
(function (akar) {
  'use strict';
  var Mate = typeof require !== 'undefined' ? require('./mate.js') : akar.Mate;

  var tolak = function (s) { return 'Tolak $' + s + '$ daripada kedua-dua belah'; };
  var tambah = function (s) { return 'Tambah $' + s + '$ pada kedua-dua belah'; };
  var darab = function (s) { return 'Darab kedua-dua belah dengan $' + s + '$'; };
  var bahagi = function (s) { return 'Bahagi kedua-dua belah dengan $' + s + '$'; };
  var KD = 'Kuasa duakan kedua-dua belah', PK = 'Punca kuasa duakan kedua-dua belah';

  var T = {
    A: [
      ['y = x + K', ['y - K = x', tolak('K')]],
      ['y = x - K', ['y + K = x', tambah('K')]],
      ['y = x + a', ['y - a = x', tolak('a')]],
      ['y = x - a', ['y + a = x', tambah('a')]],
      ['y = K - x', ['y + x = K', tambah('x')], ['x = K - y', tolak('y')]],
      ['y = a - x', ['y + x = a', tambah('x')], ['x = a - y', tolak('y')]],
      ['y = x + a + K', ['y - a - K = x', tolak('a') + ', kemudian tolak $K$']],
      ['y = x + a - K', ['y - a + K = x', tolak('a') + ', kemudian tambah $K$']]
    ],
    B: [
      ['y = K*x', ['y/K = x', bahagi('K')]],
      ['y = x/K', ['K*y = x', darab('K')]],
      ['y = a*x', ['y/a = x', bahagi('a')]],
      ['y = x/a', ['a*y = x', darab('a')]],
      ['y = K*a*x', ['y/(K*a) = x', bahagi('K*a')]],
      ['y = K/x', ['x*y = K', darab('x')], ['x = K/y', bahagi('y')]],
      ['y = a/x', ['x*y = a', darab('x')], ['x = a/y', bahagi('y')]]
    ],
    C: [
      ['y = K*x + M', ['y - M = K*x', tolak('M')], ['(y - M)/K = x', bahagi('K')]],
      ['y = K*x - a', ['y + a = K*x', tambah('a')], ['(y + a)/K = x', bahagi('K')]],
      ['y = a*x + M', ['y - M = a*x', tolak('M')], ['(y - M)/a = x', bahagi('a')]],
      ['y = a*x + b', ['y - b = a*x', tolak('b')], ['(y - b)/a = x', bahagi('a')]],
      ['y = x/K + a', ['y - a = x/K', tolak('a')], ['K*(y - a) = x', darab('K')]],
      ['y = x/a - M', ['y + M = x/a', tambah('M')], ['a*(y + M) = x', darab('a')]],
      ['y = a - K*x', ['y + K*x = a', tambah('K*x')], ['K*x = a - y', tolak('y')], ['x = (a - y)/K', bahagi('K')]]
    ],
    D: [
      ['y = K*(x + a)', ['y/K = x + a', bahagi('K')], ['y/K - a = x', tolak('a')]],
      ['y = a*(x - b)', ['y/a = x - b', bahagi('a')], ['y/a + b = x', tambah('b')]],
      ['y = (x + a)/K', ['K*y = x + a', darab('K')], ['K*y - a = x', tolak('a')]],
      ['y = (x - M)/a', ['a*y = x - M', darab('a')], ['a*y + M = x', tambah('M')]],
      ['y = (K*x - a)/N', ['N*y = K*x - a', darab('N')], ['N*y + a = K*x', tambah('a')], ['(N*y + a)/K = x', bahagi('K')]],
      ['y = K*x/N', ['N*y = K*x', darab('N')], ['N*y/K = x', bahagi('K')]],
      ['y = a*x/b', ['b*y = a*x', darab('b')], ['b*y/a = x', bahagi('a')]],
      ['y = K/(x + a)', ['y*(x + a) = K', darab('(x + a)')], ['x + a = K/y', bahagi('y')], ['x = K/y - a', tolak('a')]]
    ],
    E: [
      ['y = x^2', ['sqrt(y) = x', PK]],
      ['y = sqrt(x)', ['y^2 = x', KD]],
      ['y = x^2 + K', ['y - K = x^2', tolak('K')], ['sqrt(y - K) = x', PK]],
      ['y = K*x^2', ['y/K = x^2', bahagi('K')], ['sqrt(y/K) = x', PK]],
      ['y = sqrt(x) + a', ['y - a = sqrt(x)', tolak('a')], ['(y - a)^2 = x', KD]],
      ['y = sqrt(x - K)', ['y^2 = x - K', KD], ['y^2 + K = x', tambah('K')]],
      ['y = K*sqrt(x)', ['y/K = sqrt(x)', bahagi('K')], ['(y/K)^2 = x', KD]],
      ['y = a*x^2 - b', ['y + b = a*x^2', tambah('b')], ['(y + b)/a = x^2', bahagi('a')], ['sqrt((y + b)/a) = x', PK]]
    ]
  };

  /* Masalah harian. p = perkara asal, q = perkara baharu */
  var CERITA = [
    { buat: function (z) { var a = z.int(6, 15) * 2, b = z.int(3, a / 2 - 1); return { teks: 'Harga tiket wayang ialah RM' + a + ' bagi seorang dewasa dan RM' + b + ' bagi seorang kanak-kanak. Jumlah bayaran untuk $d$ orang dewasa dan $k$ orang kanak-kanak ialah RM$J$.', r: 'J = ' + a + '*d + ' + b + '*k', x: 'd', y: 'J', l: [['J - ' + b + '*k = ' + a + '*d', tolak(b + '*k')], ['(J - ' + b + '*k)/' + a + ' = d', bahagi(a)]], n: { d: z.int(2, 6), k: z.int(2, 7) }, tanya: 'bilangan orang dewasa', unit: 'orang' }; } },
    { buat: function (z) { var a = z.int(3, 8), b = z.pilih([2, 3, 4]); return { teks: 'Tambang teksi terdiri daripada caj permulaan RM' + a + ' dan RM' + b + ' bagi setiap kilometer. Jumlah tambang bagi perjalanan sejauh $j$ km ialah RM$T$.', r: 'T = ' + a + ' + ' + b + '*j', x: 'j', y: 'T', l: [['T - ' + a + ' = ' + b + '*j', tolak(a)], ['(T - ' + a + ')/' + b + ' = j', bahagi(b)]], n: { j: z.int(4, 20) }, tanya: 'jarak perjalanan', unit: 'km' }; } },
    { buat: function (z) { return { teks: 'Sebuah segi empat tepat mempunyai panjang $p$ cm dan lebar $q$ cm. Perimeternya ialah $K$ cm.', r: 'K = 2*p + 2*q', x: 'p', y: 'K', l: [['K - 2*q = 2*p', tolak('2*q')], ['(K - 2*q)/2 = p', bahagi(2)]], n: { q: z.int(3, 12), p: z.int(13, 25) }, tanya: 'panjang segi empat tepat', unit: 'cm' }; } },
    { buat: function (z) { return { teks: 'Sebuah segi tiga mempunyai tapak $t$ cm dan tinggi $h$ cm. Luasnya ialah $L$ cm².', r: 'L = t*h/2', x: 'h', y: 'L', l: [['2*L = t*h', darab(2)], ['2*L/t = h', bahagi('t')]], n: { t: z.int(2, 9) * 2, h: z.int(3, 15) }, tanya: 'tinggi segi tiga', unit: 'cm' }; } },
    { buat: function (z) { var h = z.int(2, 9) * 10; return { teks: 'Aina mempunyai simpanan RM' + h + '. Dia menyimpan RM$s$ setiap bulan selama $n$ bulan. Jumlah simpanannya kini ialah RM$J$.', r: 'J = ' + h + ' + n*s', x: 's', y: 'J', l: [['J - ' + h + ' = n*s', tolak(h)], ['(J - ' + h + ')/n = s', bahagi('n')]], n: { n: z.int(3, 12), s: z.int(3, 15) * 5 }, tanya: 'simpanan setiap bulan', unit: 'RM' }; } },
    { buat: function (z) { return { teks: 'Purata markah Matematik dan markah Sains seorang murid ialah $P$. Markah Matematiknya ialah $m$ dan markah Sainsnya ialah $s$.', r: 'P = (m + s)/2', x: 's', y: 'P', l: [['2*P = m + s', darab(2)], ['2*P - m = s', tolak('m')]], n: (function () { var m = z.int(50, 95), s = z.int(50, 95); if ((m + s) % 2) s--; return { m: m, s: s }; })(), tanya: 'markah Sains', unit: 'markah' }; } },
    { buat: function (z) { var b = z.int(4, 9), t = z.int(5, 12) * 100; return { teks: 'Sebuah tangki mengandungi ' + t + ' liter air. Air mengalir keluar sebanyak ' + b + ' liter setiap minit. Selepas $m$ minit, baki air ialah $B$ liter.', r: 'B = ' + t + ' - ' + b + '*m', x: 'm', y: 'B', l: [['B + ' + b + '*m = ' + t, tambah(b + '*m')], [b + '*m = ' + t + ' - B', tolak('B')], ['m = (' + t + ' - B)/' + b, bahagi(b)]], n: { m: z.int(5, 50) }, tanya: 'masa yang diambil', unit: 'minit' }; } },
    { buat: function (z) { return { teks: 'Sebuah kotak berbentuk kuboid mempunyai tapak segi empat sama bersisi $s$ cm dan tinggi $t$ cm. Isi padunya ialah $V$ cm³.', r: 'V = s^2*t', x: 's', y: 'V', l: [['V/t = s^2', bahagi('t')], ['sqrt(V/t) = s', PK]], n: { t: z.int(3, 15), s: z.int(3, 12) }, tanya: 'panjang sisi tapak', unit: 'cm' }; } }
  ];

  var KEMAHIRAN = [
    { kod: 'A', nama: 'Tambah dan tolak', contoh: 'y = x + 7' },
    { kod: 'B', nama: 'Darab dan bahagi', contoh: 'y = 4*x' },
    { kod: 'C', nama: 'Dua langkah', contoh: 'y = 3*x + 5' },
    { kod: 'D', nama: 'Kurungan dan pecahan', contoh: 'y = (x + a)/2' },
    { kod: 'E', nama: 'Kuasa dua dan punca kuasa dua', contoh: 'y = x^2 + 9' },
    { kod: 'F', nama: 'Menggantikan nilai', contoh: 'y = 2*x - a' },
    { kod: 'G', nama: 'Masalah harian', contoh: 'J = 12*d + 7*k' }
  ];

  /* Tukar K, M, N kepada nombor dan huruf templat kepada huruf soalan */
  function isi(s, peta) { return s.replace(/sqrt|[A-Za-z]+(?![a-z])/g, function (m) { return m in peta ? peta[m] : m; }); }
  function isiSebab(s, peta) { return s.replace(/\$([^$]+)\$/g, function (_, m) { return '$' + isi(m, peta) + '$'; }); }

  /* Pastikan perkara rumus sentiasa di sebelah kiri pada baris akhir */
  function susun(pers, x) {
    var b = pers.split('=').map(function (s) { return s.trim(); });
    return b[0] === x ? pers : b[1] === x ? x + ' = ' + b[0] : null;
  }
  function langkahPenuh(l, x) {
    var out = l.map(function (s) { return { m: s[0], s: s[1] }; });
    var akhir = susun(l[l.length - 1][0], x);
    if (!akhir) throw new Error('Langkah akhir tidak selesai: ' + l[l.length - 1][0]);
    out[out.length - 1].m = akhir;
    return out;
  }

  function daripadaTemplat(kod, z) {
    var t = z.pilih(T[kod]);
    var h = z.kocok(['p', 'q', 'r', 'k', 'm', 'n', 'h', 't', 'w', 'x', 'y', 'u', 'v', 'c', 'd']);
    var K = z.int(2, { A: 25, B: 20, E: 18 }[kod] || 9), N;
    do { N = z.int(2, 9); } while (fpb(K, N) > 1);
    var peta = { x: h[0], y: h[1], a: h[2], b: h[3], K: K, M: z.int(2, 15), N: N };
    return {
      kod: kod, r: isi(t[0], peta), x: h[0], y: h[1],
      l: t.slice(1).map(function (s) { return [isi(s[0], peta), isiSebab(s[1], peta)]; })
    };
  }
  function fpb(a, b) { return b ? fpb(b, a % b) : a; }
  function bulat(v) { return isFinite(v) && Math.abs(v - Math.round(v)) < 1e-9; }

  function tandaNilai(d, urut) { return urut.map(function (k) { return '$' + k + ' = ' + d[k] + '$'; }); }
  function senarai(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]; }

  /* Ganti nilai ke dalam baris akhir dan kira */
  function langkahGanti(akhir, d, x, unit) {
    var kanan = Mate.hurai(akhir.split('=')[1]), jaw = Math.round(Mate.nilai(kanan, d));
    return {
      jaw: jaw,
      l: [
        { h: Mate.papar(Mate.hurai(x)) + Mate.papar(Mate.gantiNilai(kanan, d)).replace('<math>', '<math><mo>=</mo>'), s: 'Gantikan nilai yang diberi' },
        { m: x + ' = ' + (jaw < 0 ? '-' + (-jaw) : jaw), s: unit ? (unit === 'RM' ? 'Jawapan: RM' + jaw : 'Jawapan: ' + jaw + ' ' + unit) : 'Hitung' }
      ]
    };
  }

  function ubahPerkara(kod, z) {
    var q = daripadaTemplat(kod, z), l = langkahPenuh(q.l, q.x);
    var positif = kod === 'E' && /\^2/.test(q.r) && !/sqrt/.test(q.r);
    return {
      kod: kod, markah: Math.min(l.length, 3), rumus: q.r, x: q.x, y: q.y,
      soalan: 'Jadikan $' + q.x + '$ sebagai perkara rumus.' + (positif ? ' Diberi $' + q.x + '$ ialah nombor positif.' : ''),
      langkah: l, jawapan: l[l.length - 1].m
    };
  }

  function gantiNilai(z) {
    for (var cuba = 0; cuba < 500; cuba++) {
      var q = daripadaTemplat(z.pilih(['B', 'C', 'C', 'D', 'D', 'E']), z), d = {};
      Mate.hurufDalam(q.r.split('=')[1]).forEach(function (h) { d[h] = z.int(2, 12); });
      if (/sqrt/.test(q.r)) { var s = z.int(2, 9); d[q.x] = s * s + (/sqrt\(\w - (\d+)/.test(q.r) ? +RegExp.$1 : 0); }
      d[q.y] = Mate.nilai(q.r.split('=')[1], d);
      if (!bulat(d[q.y]) || d[q.y] <= 0 || d[q.y] > 400) continue;
      d[q.y] = Math.round(d[q.y]);
      var beri = Object.keys(d).filter(function (h) { return h !== q.x && h !== q.y; });
      if (z.r() < 0.35) {
        var terus = langkahGanti(q.r, d, q.y);
        return { kod: 'F', markah: 2, rumus: q.r, x: q.y, y: q.x, soalan: 'Hitung nilai $' + q.y + '$ apabila ' + senarai(tandaNilai(d, [q.x].concat(beri))) + '.', langkah: terus.l, jawapan: q.y + ' = ' + terus.jaw, nilai: d };
      }
      var l = langkahPenuh(q.l, q.x), g = langkahGanti(l[l.length - 1].m, d, q.x);
      var plus = /\^2/.test(q.r) ? ' Diberi $' + q.x + '$ ialah nombor positif.' : '';
      return { kod: 'F', markah: 3, rumus: q.r, x: q.x, y: q.y, soalan: 'Hitung nilai $' + q.x + '$ apabila ' + senarai(tandaNilai(d, [q.y].concat(beri))) + '.' + plus, langkah: l.concat(g.l), jawapan: q.x + ' = ' + g.jaw, nilai: d };
    }
    throw new Error('Gagal menjana soalan gantian');
  }

  function masalah(z) {
    var c = z.pilih(CERITA).buat(z), d = c.n;
    d[c.y] = Math.round(Mate.nilai(c.r.split('=')[1], d));
    var l = langkahPenuh(c.l, c.x), g = langkahGanti(l[l.length - 1].m, d, c.x, c.unit);
    var beri = Object.keys(d).filter(function (h) { return h !== c.x && h !== c.y; });
    return {
      kod: 'G', markah: 4, rumus: c.r, x: c.x, y: c.y, sembunyi: true, soalan: c.teks,
      bahagian: ['Tulis satu rumus bagi $' + c.y + '$.', 'Jadikan $' + c.x + '$ sebagai perkara rumus.', 'Hitung ' + c.tanya + ' apabila ' + senarai(tandaNilai(d, [c.y].concat(beri))) + '.'],
      langkah: [{ m: c.r, s: 'Rumus daripada maklumat soalan', b: 'a' }].concat(l.map(function (s, i) { return i ? s : { m: s.m, s: s.s, b: 'b' }; }), g.l.map(function (s, i) { return i ? s : { h: s.h, s: s.s, b: 'c' }; })),
      jawapan: c.x + ' = ' + g.jaw, nilai: d
    };
  }

  function satu(kod, z) { return kod === 'F' ? gantiNilai(z) : kod === 'G' ? masalah(z) : ubahPerkara(kod, z); }

  /* Bentuk soalan tanpa mengira huruf, supaya set tidak berulang dengan huruf lain sahaja */
  function cap(q) {
    var p = {}, n = 0;
    return q.kod + (q.rumus + '|' + (q.nilai ? JSON.stringify(Object.keys(q.nilai).sort().map(function (k) { return q.nilai[k]; })) : '')).replace(/sqrt|[A-Za-z]/g, function (h) { return h === 'sqrt' ? h : (p[h] = p[h] || '#' + n++); });
  }

  /* Agih bilangan soalan sama rata, dari kemahiran mudah ke susah */
  function jana(tetapan) {
    var z = Mate.rawak(tetapan.kod + '|' + tetapan.kemahiran.join('') + '|' + tetapan.bilangan);
    var k = tetapan.kemahiran.slice().sort(), n = tetapan.bilangan, soalan = [], ada = {};
    k.forEach(function (kod, i) {
      var m = Math.floor(n / k.length) + (i < n % k.length ? 1 : 0), hurufRumus = {};
      for (var j = 0; j < m; j++) {
        var q, c, cuba = 0;
        do { q = satu(kod, z); c = cap(q); cuba++; } while (cuba < 400 && (ada[c] || (cuba < 60 && hurufRumus[c.replace(/\d+/g, '')] && j < 6)));
        ada[c] = 1; hurufRumus[c.replace(/\d+/g, '')] = 1;
        soalan.push(q);
      }
    });
    return soalan;
  }

  var X = { id: 'rumus-algebra', tajuk: 'Rumus Algebra', tingkatan: 'Tingkatan 2', bab: 3, kemahiran: KEMAHIRAN, jana: jana, satu: satu, cap: cap, T: T };
  if (typeof module !== 'undefined') module.exports = X; else (akar.Topik = akar.Topik || []).push(X);
})(this);
