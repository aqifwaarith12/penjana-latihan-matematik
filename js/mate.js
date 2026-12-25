/* Enjin Matematik: baca ungkapan teks, papar sebagai MathML, dan kira nilainya.
   Paparan dan semakan guna sumber yang sama, jadi skema tidak boleh lari daripada soalan. */
(function (akar) {
  'use strict';

  /* ---------- Penghurai ----------
     Tatatanda: + - * / ÷ ^ ( ) sqrt cbrt sin cos tan pi, 60°, nombor bercampur 1_2/3
     Hubungan: = ≈ < > ≤ ≥ :    contoh: "p = sqrt((A - 3)/2)"
     sin, cos dan tan sentiasa dalam darjah. */
  var FUNGSI = { sqrt: 1, cbrt: 1, sin: 1, cos: 1, tan: 1 };
  function hurai(teks) {
    var t = teks.match(/sqrt|cbrt|sin|cos|tan|pi|\d+_\d+\/\d+|\d+(?:\.\d+)?|[A-Za-z]|[-+*/÷^()°]/g) || [], i = 0;
    if (t.join('') !== teks.replace(/\s+/g, '')) throw new Error('Tidak faham: ' + teks);
    function tambah() {
      var a;
      if (t[i] === '-') { i++; a = { t: 'neg', a: darab() }; } else a = darab();
      while (t[i] === '+' || t[i] === '-') { var o = t[i++]; a = { t: o, a: a, b: darab() }; }
      return a;
    }
    function darab() {
      var a = tanda();
      while (t[i] === '*' || t[i] === '/' || t[i] === '÷') { var o = t[i++]; a = { t: o, a: a, b: tanda() }; }
      return a;
    }
    function tanda() {
      if (t[i] === '-') { i++; return { t: 'neg', a: tanda() }; }
      return kuasa();
    }
    function kuasa() {
      var a = asas();
      if (t[i] === '°') { i++; a = { t: '°', a: a }; }
      if (t[i] === '^') { i++; return { t: '^', a: a, b: tanda() }; }
      return a;
    }
    function asas() {
      var s = t[i++];
      if (s === '(') { var e = tambah(); if (t[i++] !== ')') throw new Error('Kurungan: ' + teks); return e; }
      if (s === 'pi') return { t: 'pi' };
      if (/_/.test(s)) { var c = s.split(/[_/]/); return { t: 'c', v: +c[0] + c[1] / c[2], p: c }; }
      if (FUNGSI[s]) { i++; var r = tambah(); if (t[i++] !== ')') throw new Error('Kurungan: ' + teks); return { t: s, a: r }; }
      if (/^\d/.test(s)) return { t: 'n', v: +s, s: s };
      if (/^[A-Za-z]$/.test(s || '')) return { t: 'v', v: s };
      throw new Error('Tidak faham: ' + teks);
    }
    var h = tambah();
    if (i !== t.length) throw new Error('Tidak faham: ' + teks);
    return h;
  }

  /* ---------- Nilai ---------- */
  function nilai(e, d) {
    if (typeof e === 'string') e = hurai(e);
    switch (e.t) {
      case 'n': case 'c': return e.v;
      case 'pi': return Math.PI;
      case '°': return nilai(e.a, d);
      case 'cbrt': return Math.cbrt(nilai(e.a, d));
      case 'sin': return Math.sin(nilai(e.a, d) * Math.PI / 180);
      case 'cos': return Math.cos(nilai(e.a, d) * Math.PI / 180);
      case 'tan': return Math.tan(nilai(e.a, d) * Math.PI / 180);
      case '÷': return nilai(e.a, d) / nilai(e.b, d);
      case 'v': if (!(e.v in d)) throw new Error('Tiada nilai ' + e.v); return d[e.v];
      case 'neg': return -nilai(e.a, d);
      case 'sqrt': return Math.sqrt(nilai(e.a, d));
      case '+': return nilai(e.a, d) + nilai(e.b, d);
      case '-': return nilai(e.a, d) - nilai(e.b, d);
      case '*': return nilai(e.a, d) * nilai(e.b, d);
      case '/': return nilai(e.a, d) / nilai(e.b, d);
      case '^': return Math.pow(nilai(e.a, d), nilai(e.b, d));
    }
  }

  function gantiNilai(e, d) {
    if (e.t === 'v') return e.v in d ? (d[e.v] < 0 ? { t: 'neg', a: { t: 'n', v: -d[e.v] }, kurung: true } : { t: 'n', v: d[e.v] }) : e;
    var o = { t: e.t, v: e.v, s: e.s, p: e.p };
    if (e.a) o.a = gantiNilai(e.a, d);
    if (e.b) o.b = gantiNilai(e.b, d);
    return o;
  }

  function hurufDalam(e, s) {
    if (typeof e === 'string') e = hurai(e);
    s = s || {};
    if (e.t === 'v') s[e.v] = 1;
    if (e.a) hurufDalam(e.a, s);
    if (e.b) hurufDalam(e.b, s);
    return Object.keys(s);
  }

  /* ---------- Paparan MathML ---------- */
  var ARAS = { '÷': 2, '°': 5, pi: 5, c: 5, cbrt: 5, sin: 3, cos: 3, tan: 3, '+': 1, '-': 1, neg: 1, '*': 2, '/': 5, '^': 4, sqrt: 5, n: 5, v: 5 };
  function mulaNombor(e) {
    if (e.t === 'n' || e.t === 'c') return true;
    if (e.t === '*' || e.t === '^' || e.t === '÷' || e.t === '°') return mulaNombor(e.a);
    return false;
  }
  function nomborTulis(e) {
    var s = e.s && +e.s === e.v ? e.s : String(e.v), b = s.split('.');
    if (b[0].length > 4) b[0] = b[0].replace(/\B(?=(\d{3})+$)/g, '\u2009');
    return b.join('.');
  }
  function bungkus(s) { return '<mrow><mo stretchy="false">(</mo>' + s + '<mo stretchy="false">)</mo></mrow>'; }
  function ml(e, min) {
    var s;
    switch (e.t) {
      case 'n': s = '<mn>' + nomborTulis(e) + '</mn>'; break;
      case 'c': s = '<mrow><mn>' + e.p[0] + '</mn><mfrac displaystyle="true"><mn>' + e.p[1] + '</mn><mn>' + e.p[2] + '</mn></mfrac></mrow>'; break;
      case 'pi': s = '<mi mathvariant="normal">π</mi>'; break;
      case '°': s = '<mrow>' + ml(e.a, 5) + '<mo lspace="0" rspace="0">°</mo></mrow>'; break;
      case 'sin': case 'cos': case 'tan': s = '<mrow><mi>' + e.t + '</mi><mspace width="0.17em"></mspace>' + ml(e.a, 2) + '</mrow>'; break;
      case 'cbrt': s = '<mroot><mrow>' + ml(e.a, 0) + '</mrow><mn>3</mn></mroot>'; break;
      case '÷': s = '<mrow>' + ml(e.a, 2) + '<mo>÷</mo>' + ml(e.b, 3) + '</mrow>'; break;
      case 'v': s = '<mi>' + e.v + '</mi>'; break;
      case 'neg': s = '<mrow><mo form="prefix">−</mo>' + ml(e.a, 2) + '</mrow>'; break;
      case '+': s = '<mrow>' + ml(e.a, 1) + '<mo>+</mo>' + ml(e.b, e.b.t === 'neg' ? 2 : 1) + '</mrow>'; break;
      case '-': s = '<mrow>' + ml(e.a, 1) + '<mo>−</mo>' + ml(e.b, 2) + '</mrow>'; break;
      case '*':
        var kiri = e.b; while (kiri.t === '*') kiri = kiri.a;
        var kali = mulaNombor(e.b) || (kiri !== e.b && kiri.t === '/' && e.a.t !== 'v') || (e.b.t === 'neg' && (mulaNombor(e.b.a) || e.b.a.t === '/') && /^(n|c|neg|\/|\^|\*)$/.test(e.a.t)) || (e.b.t === '/' && e.a.t !== 'v') || (e.a.t === '^' && e.b.t === '^') ? '<mo>×</mo>' : '<mo>&#x2062;</mo>';
        s = '<mrow>' + ml(e.a, 2) + kali + ml(e.b, 2) + '</mrow>'; break;
      case '/': s = '<mfrac displaystyle="true"><mrow>' + ml(e.a, 0) + '</mrow><mrow>' + ml(e.b, 0) + '</mrow></mfrac>'; break;
      case '^': s = '<msup>' + (/^(\/|sqrt|cbrt)$/.test(e.a.t) ? bungkus(ml(e.a, 0)).replace(/stretchy="false"/g, 'stretchy="true"') : ml(e.a, 5)) + ml(e.b, 0).replace(/displaystyle="true"/g, 'displaystyle="false"') + '</msup>'; break;
      case 'sqrt': s = '<msqrt>' + ml(e.a, 0) + '</msqrt>'; break;
    }
    return ARAS[e.t] < (min || 0) || e.kurung ? bungkus(s) : s;
  }
  function papar(x) {
    var isi = typeof x !== 'string' ? ml(x, 0) : x.split(/([=≈<>≤≥:])/).map(function (b, i) {
      return i % 2 ? '<mo>' + b.replace('<', '&lt;').replace('>', '&gt;') + '</mo>' : b.trim() ? ml(hurai(b), 0) : '';
    }).join('');
    return '<math>' + isi + '</math>';
  }

  /* Teks dengan formula antara tanda $...$ */
  function teksMate(s) {
    return s.replace(/\$([^$]+)\$/g, function (_, m) { return papar(m); });
  }

  /* ---------- Nombor rawak berbenih: kod set sama, soalan sama ---------- */
  function rawak(benih) {
    var h = 2166136261;
    for (var i = 0; i < benih.length; i++) { h ^= benih.charCodeAt(i); h = Math.imul(h, 16777619); }
    function r() {
      h = (h + 0x6D2B79F5) | 0;
      var t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    return {
      r: r,
      int: function (a, b) { return a + Math.floor(r() * (b - a + 1)); },
      pilih: function (a) { return a[Math.floor(r() * a.length)]; },
      kocok: function (a) {
        a = a.slice();
        for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
        return a;
      }
    };
  }

  var M = { hurai: hurai, nilai: nilai, gantiNilai: gantiNilai, hurufDalam: hurufDalam, papar: papar, teksMate: teksMate, rawak: rawak };
  if (typeof module !== 'undefined') module.exports = M; else akar.Mate = M;
})(this);
