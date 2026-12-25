/* Enjin Matematik: baca ungkapan teks, papar sebagai MathML, dan kira nilainya.
   Paparan dan semakan guna sumber yang sama, jadi skema tidak boleh lari daripada soalan. */
(function (akar) {
  'use strict';

  /* ---------- Penghurai ----------
     Tatatanda: + - * / ^ ( ) sqrt(...)   contoh: "p = sqrt((A - 3)/2)" */
  function hurai(teks) {
    var t = teks.match(/sqrt|\d+(?:\.\d+)?|[A-Za-z]|[-+*/^()]/g) || [], i = 0;
    if (t.join('') !== teks.replace(/\s+/g, '')) throw new Error('Tidak faham: ' + teks);
    function tambah() {
      var a = darab();
      while (t[i] === '+' || t[i] === '-') { var o = t[i++]; a = { t: o, a: a, b: darab() }; }
      return a;
    }
    function darab() {
      var a = tanda();
      while (t[i] === '*' || t[i] === '/') { var o = t[i++]; a = { t: o, a: a, b: tanda() }; }
      return a;
    }
    function tanda() {
      if (t[i] === '-') { i++; return { t: 'neg', a: tanda() }; }
      return kuasa();
    }
    function kuasa() {
      var a = asas();
      if (t[i] === '^') { i++; return { t: '^', a: a, b: tanda() }; }
      return a;
    }
    function asas() {
      var s = t[i++];
      if (s === '(') { var e = tambah(); if (t[i++] !== ')') throw new Error('Kurungan: ' + teks); return e; }
      if (s === 'sqrt') { i++; var r = tambah(); if (t[i++] !== ')') throw new Error('Kurungan: ' + teks); return { t: 'sqrt', a: r }; }
      if (/^\d/.test(s)) return { t: 'n', v: +s };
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
      case 'n': return e.v;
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
    var o = { t: e.t, v: e.v };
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
  var ARAS = { '+': 1, '-': 1, neg: 1, '*': 2, '/': 5, '^': 4, sqrt: 5, n: 5, v: 5 };
  function mulaNombor(e) {
    if (e.t === 'n') return true;
    if (e.t === '*' || e.t === '^') return mulaNombor(e.a);
    return false;
  }
  function bungkus(s) { return '<mrow><mo stretchy="false">(</mo>' + s + '<mo stretchy="false">)</mo></mrow>'; }
  function ml(e, min) {
    var s;
    switch (e.t) {
      case 'n': s = '<mn>' + e.v + '</mn>'; break;
      case 'v': s = '<mi>' + e.v + '</mi>'; break;
      case 'neg': s = '<mrow><mo form="prefix">−</mo>' + ml(e.a, 2) + '</mrow>'; break;
      case '+': s = '<mrow>' + ml(e.a, 1) + '<mo>+</mo>' + ml(e.b, e.b.t === 'neg' ? 2 : 1) + '</mrow>'; break;
      case '-': s = '<mrow>' + ml(e.a, 1) + '<mo>−</mo>' + ml(e.b, 2) + '</mrow>'; break;
      case '*':
        var kali = mulaNombor(e.b) || (e.b.t === '/' && e.a.t !== 'v') || (e.a.t === '^' && e.b.t === '^') ? '<mo>×</mo>' : '<mo>&#x2062;</mo>';
        s = '<mrow>' + ml(e.a, 2) + kali + ml(e.b, 2) + '</mrow>'; break;
      case '/': s = '<mfrac displaystyle="true"><mrow>' + ml(e.a, 0) + '</mrow><mrow>' + ml(e.b, 0) + '</mrow></mfrac>'; break;
      case '^': s = '<msup>' + (e.a.t === '/' ? bungkus(ml(e.a, 0)).replace(/stretchy="false"/g, 'stretchy="true"') : ml(e.a, 5)) + ml(e.b, 0) + '</msup>'; break;
      case 'sqrt': s = '<msqrt>' + ml(e.a, 0) + '</msqrt>'; break;
    }
    return ARAS[e.t] < (min || 0) || e.kurung ? bungkus(s) : s;
  }
  function papar(x) {
    var isi = (typeof x === 'string' ? x.split('=').map(hurai) : [x]).map(function (e) { return ml(e, 0); }).join('<mo>=</mo>');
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
