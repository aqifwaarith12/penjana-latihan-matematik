/* Alat bersama untuk semua topik: nombor, ungkapan, rajah, dan penjana set.

   Satu soalan ditulis sebagai  { t: teks, r: rumus, g: rajah, l: [[langkah, sebab], ...], j: jawapan, semak: fungsi }
   - Matematik dalam teks diletak antara $...$.
   - Langkah biasa ialah persamaan. Langkah bermula dengan ~ ialah teks. Langkah { g } ialah rajah.
   - d: nilai pemboleh ubah untuk menyemak langkah; id: true jika langkah ialah identiti algebra.
   - semak mesti mengira jawapan dengan cara lain daripada skema. Ia hanya digunakan oleh ujian. */
(function (akar) {
  'use strict';
  const Mate = typeof require !== 'undefined' ? require('./mate.js') : akar.Mate;
  const B = {};

  /* ---------- Nombor ---------- */
  B.bul = v => +(+v).toFixed(8);
  B.fpb = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  B.gstk = (a, b) => a * b / B.fpb(a, b);
  B.int = v => Math.abs(v - Math.round(v)) < 1e-9;
  B.sama = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
  B.faktor = n => { const a = []; for (let i = 1; i <= n; i++) if (n % i === 0) a.push(i); return a; };
  B.perdana = n => { const a = []; for (let p = 2; n > 1; p++) while (n % p === 0) { a.push(p); n /= p; } return a; };
  B.jum = a => B.bul(a.reduce((x, y) => x + y, 0));
  B.julat = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  /* ---------- Tulisan ---------- */
  B.k = v => v < 0 ? `(-${B.bul(-v)})` : `${B.bul(v)}`;            // dalam operasi: (-5)
  B.n = v => v < 0 ? `-${B.bul(-v)}` : `${B.bul(v)}`;              // di hadapan: -5
  B.T = v => { let s = String(B.bul(Math.abs(v))).split('.'); if (s[0].length > 4) s[0] = s[0].replace(/\B(?=(\d{3})+$)/g, '\u2009'); return (v < 0 ? '−' : '') + s.join('.'); };
  B.titik = (x, y) => `(${B.T(x)}, ${B.T(y)})`;
  B.RM = v => { const s = (B.int(v) ? String(Math.round(v)) : v.toFixed(2)).split('.'); if (s[0].length > 3) s[0] = s[0].replace(/\B(?=(\d{3})+$)/g, '\u2009'); return 'RM' + s.join('.'); };
  B.pec = (a, b) => { if (b < 0) { a = -a; b = -b; } const f = B.fpb(a, b) || 1; a /= f; b /= f; return b === 1 ? B.n(a) : (a < 0 ? '-' : '') + Math.abs(a) + '/' + b; };
  B.camp = (a, b) => { const f = B.fpb(a, b); a /= f; b /= f; const s = a < 0 ? '-' : ''; a = Math.abs(a); return b === 1 ? s + a : a > b ? `${s}${Math.floor(a / b)}_${a % b}/${b}` : `${s}${a}/${b}`; };
  B.kur = s => /^-/.test(s) ? `(${s})` : s;
  B.seb = (v, x) => (v === 1 ? '' : v === -1 ? '-' : B.n(v) + '*') + x;                 // -x, 3*x
  B.tam = (v, x) => v === 0 ? '' : (v < 0 ? ' - ' : ' + ') + (x ? (Math.abs(v) === 1 ? '' : Math.abs(v) + '*') + x : B.bul(Math.abs(v)));
  B.lin = (a, x, b) => a === 0 ? B.n(b) : B.seb(a, x) + B.tam(b);
  B.senarai = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1];
  B.set = a => '{' + a.join(', ') + '}';

  /* ---------- Rajah (SVG hitam putih) ---------- */
  const f1 = v => +v.toFixed(1);
  B.svg = (w, h, isi, alt) => `<svg class="rajah" viewBox="0 0 ${f1(w)} ${f1(h)}" width="${f1(w)}" height="${f1(h)}" role="img" aria-label="${alt || 'Rajah soalan'}">${isi}</svg>`;
  B.grs = (a, b, c) => `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}"${c ? ` class="${c}"` : ''}/>`;
  B.tks = (p, s, c) => `<text x="${f1(p[0])}" y="${f1(p[1] + 5)}"${c ? ` class="${c}"` : ''}>${String(s).replace(/^(\d*)([a-z])(?=$| cm| m|°)/, '$1<tspan font-style="italic">$2</tspan>')}</text>`;
  B.bul2 = (p, r, c) => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(r)}"${c ? ` class="${c}"` : ''}/>`;
  B.ply = (a, c) => `<polygon points="${a.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ')}"${c ? ` class="${c}"` : ''}/>`;
  B.arah = (p, a, r) => [p[0] + r * Math.cos(a * Math.PI / 180), p[1] - r * Math.sin(a * Math.PI / 180)];
  const sdt = (p, q) => Math.atan2(p[1] - q[1], q[0] - p[0]) * 180 / Math.PI;
  /* tanda sudut di P antara arah PA dan PB */
  B.sudut = (P, A, C, label, r) => {
    let a = sdt(P, A), b = ((sdt(P, C) - a) % 360 + 360) % 360;
    if (b > 180) { a += b; b = 360 - b; }
    r = r || (b < 35 ? 26 : 18);
    const u = B.arah(P, a, r), v = B.arah(P, a + b, r), m = B.arah(P, a + b / 2, r + (b < 35 ? 20 : 15));
    const siku = Math.abs(b - 90) < .5 && label === 'L';
    if (siku) { const x = B.arah(P, a, 11), y = B.arah(P, a + b, 11); return `<path d="M${f1(x[0])} ${f1(x[1])}L${f1(x[0] + y[0] - P[0])} ${f1(x[1] + y[1] - P[1])}L${f1(y[0])} ${f1(y[1])}"/>`; }
    return `<path d="M${f1(u[0])} ${f1(u[1])}A${r} ${r} 0 0 0 ${f1(v[0])} ${f1(v[1])}"/>` + (label ? B.tks(m, label) : '');
  };
  /* Poligon dengan label bucu, sisi dan sudut. titik dalam unit matematik (y ke atas) */
  B.bentuk = (titik, o) => {
    o = o || {}; const W = o.w || 200, P = 30;
    const xs = titik.map(p => p[0]), ys = titik.map(p => p[1]), x0 = Math.min(...xs), y1 = Math.max(...ys);
    const lx = Math.max(...xs) - x0, ly = y1 - Math.min(...ys), s = Math.min(W / lx, (o.h || 130) / ly);
    const q = titik.map(p => [(p[0] - x0) * s + P + 8, (y1 - p[1]) * s + P]), m = o.tutup || q.length, luar = q.slice(0, m);
    const c = [B.jum(luar.map(p => p[0])) / m, B.jum(luar.map(p => p[1])) / m];
    const keluar = (p, d) => { const a = [p[0] - c[0], p[1] - c[1]], r = Math.hypot(...a) || 1; return [p[0] + a[0] / r * d, p[1] + a[1] / r * d]; };
    let t = B.ply(luar);
    (o.garis || []).forEach(g => { t += B.grs(q[g[0]], q[g[1]], g[2]); });
    (o.nama || []).forEach((x, i) => { if (x) t += B.tks(o.geser && o.geser[i] ? [q[i][0] + o.geser[i][0], q[i][1] + o.geser[i][1]] : keluar(q[i], 15), x, 'i'); });
    (o.sisi || []).forEach((x, i) => {
      if (!x) return; const a = q[i], b = q[(i + 1) % m], n = [b[1] - a[1], a[0] - b[0]], r = Math.hypot(...n), h = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const g = (h[0] - c[0]) * n[0] + (h[1] - c[1]) * n[1] < 0 ? -1 : 1, dk = 13 + x.length * 3.2 * Math.abs(n[0] / r);
      t += B.tks([h[0] + g * n[0] / r * dk, h[1] + g * n[1] / r * dk], x);
    });
    (o.sudut || []).forEach((x, i) => { if (x) t += B.sudut(q[i], q[(i + m - 1) % m], q[(i + 1) % m], x); });
    (o.label || []).forEach(x => { const a = q[x[0]], b = q[x[1]]; t += B.tks([(a[0] + b[0]) / 2 + (x[3] || 0), (a[1] + b[1]) / 2 + (x[4] || 0)], x[2]); });
    (o.sudut2 || []).forEach(x => { t += B.sudut(q[x[0]], q[x[1]], q[x[2]], x[3]); });
    return B.svg(lx * s + 2 * P + 16, ly * s + 2 * P, t);
  };
  /* Satah Cartes. isi(X) menerima fungsi penukar titik */
  B.satah = (x0, x1, y0, y1, isi, o) => {
    o = o || {}; const u = o.u || 20, sx = o.sx || 1, sy = o.sy || 1, P = 16;
    const X = p => [(p[0] - x0) / sx * u + P, (y1 - p[1]) / sy * u + P]; let t = '';
    for (let x = x0; x <= x1; x += sx) t += B.grs(X([x, y0]), X([x, y1]), 'g');
    for (let y = y0; y <= y1; y += sy) t += B.grs(X([x0, y]), X([x1, y]), 'g');
    const O = X([Math.max(x0, 0), Math.max(y0, 0)]);
    t += B.grs(X([x0, Math.max(y0, 0)]), X([x1, Math.max(y0, 0)]), 'p') + B.grs(X([Math.max(x0, 0), y0]), X([Math.max(x0, 0), y1]), 'p');
    const lk = o.langkau || 2;
    for (let x = x0; x < x1; x += sx) if (x && Math.round(x / sx) % lk === 0) t += B.tks([X([x, 0])[0], O[1] + 10], B.T(x), 'k');
    for (let y = y0; y < y1; y += sy) if (y && Math.round(y / sy) % lk === 0) t += B.tks([O[0] - 5, X([0, y])[1] - 1], B.T(y), 'k h');
    t += B.tks([X([x1, 0])[0] + 9, O[1] - 1], o.nx || 'x', 'i') + B.tks([O[0], X([0, y1])[1] - 10], o.ny || 'y', 'i');
    return B.svg((x1 - x0) / sx * u + 2 * P + 4, (y1 - y0) / sy * u + 2 * P + 4, `<g transform="translate(2 4)">${t}${isi(X)}</g>`);
  };
  /* Pepejal. L ialah label ukuran */
  B.kuboid = (p, l, t, L) => { const s = 105 / Math.max(p, t * 1.1, l), P = Math.max(p * s, 34), Tt = Math.max(t * s, 26), d = Math.max(l * s * .5, 16), x = 40, y = 22 + d * .7;
    const A = [x, y + Tt], C = [x + P, y + Tt], D = [x + P, y], E = [x, y], g = q => [q[0] + d, q[1] - d * .7];
    return B.svg(P + d + 95, Tt + d * .7 + 48, B.ply([A, C, D, E]) + B.ply([E, D, g(D), g(E)]) + B.ply([C, g(C), g(D), D]) + B.grs(A, g(A), 'u') + B.grs(g(A), g(C), 'u') + B.grs(g(A), g(E), 'u') + B.tks([x + P / 2, y + Tt + 13], L[0]) + B.tks([x + P + d / 2 + 24, y + Tt - d * .35 + 8], L[1]) + B.tks([x + P + d + 24, y + Tt / 2 - d * .7], L[2])); };
  const lps = (x, y, a, b, c) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(a)}" ry="${f1(b)}"${c ? ` class="${c}"` : ''}/>`;
  B.silinder = (r, t, lr, lt) => { const s = 90 / Math.max(2 * r, t), R = Math.max(r * s, 22), H = Math.max(t * s, 30), x = 30 + R, y = 26; return B.svg(2 * R + 95, H + 52, lps(x, y, R, R * .3) + `<path d="M${f1(x - R)} ${y}V${f1(y + H)}A${f1(R)} ${f1(R * .3)} 0 0 0 ${f1(x + R)} ${f1(y + H)}V${y}"/><path class="u" d="M${f1(x - R)} ${f1(y + H)}A${f1(R)} ${f1(R * .3)} 0 0 1 ${f1(x + R)} ${f1(y + H)}"/>` + B.grs([x, y], [x + R, y], 'u') + B.tks([x + R / 2, y - R * .3 - 9], lr) + B.tks([x + R + 27, y + H / 2], lt)); };
  B.kon = (r, t, lr, lt, ls) => { const s = 95 / Math.max(2 * r, t), R = r * s, H = t * s, x = 34 + R, y = 14; return B.svg(2 * R + 90, H + 48, `<path d="M${f1(x - R)} ${f1(y + H)}L${f1(x)} ${y}L${f1(x + R)} ${f1(y + H)}A${f1(R)} ${f1(R * .26)} 0 0 1 ${f1(x - R)} ${f1(y + H)}"/><path class="u" d="M${f1(x - R)} ${f1(y + H)}A${f1(R)} ${f1(R * .26)} 0 0 1 ${f1(x + R)} ${f1(y + H)}"/>` + (lt ? B.grs([x, y], [x, y + H], 'u') + B.tks([x - 20, y + H * .62], lt) : '') + (lr ? B.grs([x, y + H], [x + R, y + H], 'u') + B.tks([x + R / 2, y + H + R * .26 + 12], lr) : '') + (ls ? B.tks([x + R / 2 + 28, y + H / 2 - 4], ls) : '')); };
  B.sfera = (l) => B.svg(150, 124, B.bul2([75, 62], 52) + lps(75, 62, 52, 14, 'u') + B.grs([75, 62], [127, 62]) + B.ttk([75, 62]) + B.tks([101, 50], l));
  B.piramid = (a, t, la, lt) => { const s = 100 / Math.max(a * 1.35, t), P = a * s, H = t * s, d = P * .42, x = 34, y = 14 + H + d * .3, A = [x, y + d * .3], C = [x + P, y + d * .3], D = [x + P + d, y - d * .3], E = [x + d, y - d * .3], O = [x + (P + d) / 2, y], V = [O[0], O[1] - H]; return B.svg(P + d + 80, H + d * .6 + 46, B.grs(A, C) + B.grs(C, D) + B.grs(A, E, 'u') + B.grs(E, D, 'u') + B.grs(V, A) + B.grs(V, C) + B.grs(V, D) + B.grs(V, E, 'u') + B.grs(V, O, 'u') + B.tks([(A[0] + C[0]) / 2, A[1] + 13], la) + B.tks([O[0] + 23, O[1] - H * .33], lt)); };
  B.prisma3 = (a, t, l, L) => { const s = 85 / Math.max(a, t), P = Math.max(a * s, 34), H = Math.max(t * s, 34), d = 75, x = 44, y = 18, A = [x, y + H + 26], C = [x + P, y + H + 26], D = [x, y + 26], g = q => [q[0] + d, q[1] - 26]; return B.svg(P + d + 90, H + 74, B.ply([A, C, D]) + B.grs(D, g(D)) + B.grs(C, g(C)) + B.grs(g(D), g(C)) + B.grs(A, g(A), 'u') + B.grs(g(A), g(C), 'u') + B.grs(g(A), g(D), 'u') + B.sudut(A, C, D, 'L') + B.tks([x + P / 2, A[1] + 13], L[0]) + B.tks([x - 22, A[1] - H / 2], L[1]) + B.tks([x + P + d / 2 + 20, C[1] - 4], L[2]) + (L[3] ? B.tks([x + P / 2 + 20, y + 26 + H / 2 - 12], L[3]) : '')); };
  B.sektor = (a, l, o) => { o = o || {}; const O = [90, 90], r = 70, s = -90 - a / 2 + (o.pusing || 0), u = B.arah(O, s, r), v = B.arah(O, s + a, r), bsr = a > 180 ? 1 : 0; const pdk = !o.penuh && a <= 180, isi = (o.penuh ? B.bul2(O, r) : '') + `<path${o.lorek ? ' class="l"' : ''} d="M90 90L${f1(u[0])} ${f1(u[1])}A${r} ${r} 0 ${bsr} 0 ${f1(v[0])} ${f1(v[1])}Z"/>` + B.ttk(O, 'O', 0, -13) + B.tks(B.arah(O, s + a / 2, a < 60 ? 42 : 27), a + '°') + B.tks(B.arah([(90 + v[0]) / 2, (90 + v[1]) / 2], s + a + 90, 24), l); return B.svg(180, pdk ? 110 : 180, pdk ? `<g transform="translate(0 -62)">${isi}</g>` : isi); };
  B.graf = (f, X, a, b, y0, y1) => { let d = '', on = false; for (let i = 0; i <= 160; i++) { const x = a + (b - a) * i / 160, y = f(x); if (!isFinite(y) || y < y0 || y > y1) { on = false; continue; } const p = X([x, y]); d += (on ? 'L' : 'M') + f1(p[0]) + ' ' + f1(p[1]); on = true; } return `<path d="${d}"/>`; };
  B.ttk = (p, s, dx, dy) => B.bul2(p, 3, 't') + (s ? B.tks([p[0] + (dx === undefined ? 9 : dx), p[1] + (dy === undefined ? -9 : dy)], s, 'i') : '');
  B.jadual = brs => '<table class="jadual">' + brs.map(b => '<tr>' + b.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join('') + '</tr>').join('') + '</table>';

  /* ---------- Topik dan set ---------- */
  function siap(kod, q) {
    const l = (q.l || []).map(x => x.g ? x : x[0][0] === '~' ? { t: x[0].slice(1), s: x[1] || '' } : { m: x[0], s: x[1] || '' });
    l.push({ t: q.j, s: q.sj || 'Jawapan' });
    const o = { kod, soalan: q.t, rumus: q.r || '', rajah: q.g || '', bahagian: q.b, lebar: !!q.lebar, markah: q.mk || Math.max(1, Math.min(4, l.length - (l.length > 1 ? 1 : 0))), langkah: l, d: q.d, id: q.id };
    Object.defineProperty(o, 'semak', { value: q.semak, enumerable: false });
    return o;
  }
  B.daftar = (tingkatan, bab, tajuk, kemahiran) => {
    const T = { id: `t${tingkatan}b${bab}`, tajuk, tingkatan: 'Tingkatan ' + tingkatan, bab, kemahiran: kemahiran.map((x, i) => ({ kod: 'ABCDEFGH'[i], nama: x[0], contoh: x[1], buat: x[2] })) };
    T.cap = q => q.soalan + '|' + q.rumus + '|' + q.rajah + '|' + (q.bahagian || '');
    T.jana = s => {
      const z = Mate.rawak([s.kod, T.id, s.kemahiran.join(''), s.bilangan].join('|')), k = s.kemahiran.slice().sort(), ada = {}, out = [];
      k.forEach((kod, i) => {
        const F = T.kemahiran.find(x => x.kod === kod).buat, m = Math.floor(s.bilangan / k.length) + (i < s.bilangan % k.length ? 1 : 0);
        for (let j = 0; j < m; j++) {
          let q = null;
          for (let c = 0; c < 900; c++) { const x = F[c < 150 ? j % F.length : z.int(0, F.length - 1)](z); if (!x) continue; q = siap(kod, x); if (!ada[T.cap(q)]) break; }
          if (!q) throw new Error('Gagal menjana ' + T.id + kod);
          ada[T.cap(q)] = 1; out.push(q);
        }
      });
      return out;
    };
    B.topik.push(T);
  };
  B.topik = [];
  if (typeof module !== 'undefined') module.exports = B; else { akar.Bantu = B; akar.Topik = B.topik; }
})(this);
