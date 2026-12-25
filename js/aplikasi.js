(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  Topik.sort(function (a, b) { return a.tingkatan === b.tingkatan ? a.bab - b.bab : a.tingkatan < b.tingkatan ? -1 : 1; });
  var topik = Topik[0], paparan = 'soalan';
  function semuaKod() { return topik.kemahiran.map(function (k) { return k.kod; }); }
  var T = { kod: '', kemahiran: semuaKod(), bilangan: 20, tajuk: '', ruang: true };

  function kodBaharu() {
    var a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', s = '';
    for (var i = 0; i < 5; i++) s += a[Math.floor(Math.random() * a.length)];
    return s;
  }
  function kemas(s) { return s.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12); }
  function selamat(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

  /* Tetapan disimpan dalam alamat, jadi pautan boleh dikongsi tanpa pangkalan data */
  function bacaAlamat() {
    var p = new URLSearchParams(location.hash.slice(1));
    /* pautan lama tiada t dan hanya merujuk Rumus Algebra */
    var id = p.get('t') || (p.get('kod') ? 'rumus-algebra' : ''), jumpa = Topik.filter(function (x) { return x.id === id; })[0];
    if (jumpa && jumpa !== topik) tukarTopik(jumpa);
    if (p.get('kod')) T.kod = kemas(p.get('kod'));
    if (p.get('k')) { var k = topik.kemahiran.map(function (x) { return x.kod; }).filter(function (x) { return p.get('k').indexOf(x) >= 0; }); if (k.length) T.kemahiran = k; }
    var n = parseInt(p.get('n'), 10);
    if (n) T.bilangan = Math.min(50, Math.max(5, n));
  }
  function tulisAlamat() {
    try { history.replaceState(null, '', '#t=' + topik.id + '&kod=' + T.kod + '&k=' + T.kemahiran.join('') + '&n=' + T.bilangan); } catch (e) { /* sesetengah pelayar menyekat ini untuk fail tempatan */ }
  }

  function tukarTopik(x) {
    var asal = !T.tajuk || T.tajuk === 'Latihan ' + topik.tajuk;
    topik = x; T.kemahiran = semuaKod(); if (asal) T.tajuk = 'Latihan ' + x.tajuk;
    senaraiKemahiran();
  }
  function senaraiKemahiran() {
    $('topik').value = topik.id;
    $('kemahiran').innerHTML = topik.kemahiran.map(function (k) {
      return '<label class="kem"><input type="checkbox" name="kem" value="' + k.kod + '"><span>' + k.kod + '. ' + k.nama + '</span><small>' + (k.contoh[0] === '~' ? Mate.teksMate(k.contoh.slice(1)) : Mate.papar(k.contoh)) + '</small></label>';
    }).join('');
  }

  function kumpul(soalan) {
    return topik.kemahiran.map(function (k) { return { k: k, s: soalan.filter(function (q) { return q.kod === k.kod; }) }; }).filter(function (g) { return g.s.length; });
  }
  function kepala(tajuk, sub, isian, jumlah) {
    return '<div class="kepala"><h2>' + selamat(tajuk) + '</h2><p>' + sub + '</p>' +
      (isian ? '<div class="isian"><span>Nama:</span><span>Tarikh:</span><span class="markah" data-m="' + jumlah + '">Markah:</span></div>' : '') + '</div>';
  }
  function kaki() { return '<div class="kaki"><span>LearnMathematicsTogether</span><span>Kod set: ' + T.kod + '</span></div>'; }

  function kertasSoalan(soalan) {
    var no = 0, jum = soalan.reduce(function (a, q) { return a + q.markah; }, 0);
    return '<section>' + kepala(T.tajuk || topik.tajuk, topik.tingkatan + ', Bab ' + topik.bab + ': ' + topik.tajuk, true, jum) +
      kumpul(soalan).map(function (g) {
        return '<div class="bahagian"><h3>' + g.k.kod + '. ' + g.k.nama + '</h3><div class="grid">' + g.s.map(function (q) {
          no++;
          var lukis = q.langkah.some(function (l) { return l.g; });
          var ruang = T.ruang ? '<div class="kosong" style="height:' + (q.sembunyi || lukis ? 150 : 14 + 32 * Math.min(q.langkah.length, 4)) + 'px"></div>' : '';
          return '<div class="soalan' + (q.sembunyi || /<table/.test(q.soalan) ? ' lebar' : '') + '"><b>' + no + '</b><div><div>' + Mate.teksMate(q.soalan) + '</div>' +
            (q.sembunyi ? '<ol>' + q.bahagian.map(function (b, i) { return '<li><span>(' + 'abc'[i] + ')</span><span>' + Mate.teksMate(b) + '</span></li>'; }).join('') + '</ol>' : (q.rumus ? '<p class="rumus">' + Mate.papar(q.rumus) + '</p>' : '') + (q.rajah || '')) +
            '<p class="m">[' + q.markah + ' markah]</p></div>' + ruang + '</div>';
        }).join('') + '</div></div>';
      }).join('') + kaki() + '</section>';
  }
  function kertasSkema(soalan) {
    var no = 0;
    return '<section class="skema">' + kepala('Skema jawapan', selamat(T.tajuk || topik.tajuk), false) +
      kumpul(soalan).map(function (g) {
        return '<div class="bahagian"><h3>' + g.k.kod + '. ' + g.k.nama + '</h3><div class="grid">' + g.s.map(function (q) {
          no++;
          return '<div class="soalan"><b>' + no + '</b><div>' + (q.sembunyi || !q.rumus ? '' : '<p class="rumus">' + Mate.papar(q.rumus) + '</p>') + '<div class="langkah">' +
            q.langkah.map(function (l, i) {
              return '<div' + (i === q.langkah.length - 1 ? ' class="akhir"' : '') + '>' + (l.b ? '(' + l.b + ') ' : '') + (l.h || l.g || (l.t !== undefined ? Mate.teksMate(l.t) : Mate.papar(l.m))) + '</div><div class="sebab">' + Mate.teksMate(l.s) + '</div>';
            }).join('') + '</div></div></div>';
        }).join('') + '</div></div>';
      }).join('') + kaki() + '</section>';
  }

  function lukis(mod) {
    var ok = T.kemahiran.length > 0;
    $('ralat').textContent = ok ? '' : 'Pilih sekurang-kurangnya satu kemahiran untuk menjana soalan.';
    $('cetak').disabled = !ok;
    if (!ok) { $('kertas').innerHTML = ''; return; }
    var s = topik.jana(T), m = mod || paparan;
    $('kertas').innerHTML = (m !== 'skema' ? kertasSoalan(s) : '') + (m !== 'soalan' ? kertasSkema(s) : '');
    tulisAlamat();
  }
  function segerak() {
    $('kod').value = T.kod; $('bilangan').value = T.bilangan; $('paparBil').textContent = T.bilangan;
    $('tajuk').value = T.tajuk; $('ruang').checked = T.ruang;
    document.querySelectorAll('[name=kem]').forEach(function (c) { c.checked = T.kemahiran.indexOf(c.value) >= 0; });
    var semua = T.kemahiran.length === topik.kemahiran.length;
    $('semua').textContent = semua ? 'Kosongkan pilihan' : 'Pilih semua';
  }
  function kemasKini() { segerak(); lukis(); }
  function setPaparan(p) {
    paparan = p;
    $('lihatSoalan').setAttribute('aria-pressed', p === 'soalan'); $('lihatSkema').setAttribute('aria-pressed', p === 'skema');
    lukis();
  }

  $('topik').innerHTML = ['Tingkatan 1', 'Tingkatan 2', 'Tingkatan 3'].map(function (t) {
    return '<optgroup label="' + t + '">' + Topik.filter(function (x) { return x.tingkatan === t; }).map(function (x) { return '<option value="' + x.id + '">' + x.bab + '. ' + x.tajuk + '</option>'; }).join('') + '</optgroup>';
  }).join('');
  T.tajuk = 'Latihan ' + topik.tajuk;
  senaraiKemahiran();
  $('topik').onchange = function () { var id = this.value; tukarTopik(Topik.filter(function (x) { return x.id === id; })[0]); T.kod = kodBaharu(); kemasKini(); };

  $('kemahiran').addEventListener('change', function () {
    T.kemahiran = Array.prototype.filter.call(document.querySelectorAll('[name=kem]'), function (c) { return c.checked; }).map(function (c) { return c.value; });
    kemasKini();
  });
  $('semua').onclick = function () { T.kemahiran = T.kemahiran.length === topik.kemahiran.length ? [] : topik.kemahiran.map(function (k) { return k.kod; }); kemasKini(); };
  $('bilangan').oninput = function () { T.bilangan = +this.value; $('paparBil').textContent = this.value; lukis(); };
  $('tajuk').oninput = function () { T.tajuk = this.value; lukis(); };
  $('ruang').onchange = function () { T.ruang = this.checked; lukis(); };
  $('kod').onchange = function () { T.kod = kemas(this.value) || kodBaharu(); kemasKini(); };
  $('baharu').onclick = function () { T.kod = kodBaharu(); kemasKini(); };
  $('lihatSoalan').onclick = function () { setPaparan('soalan'); };
  $('lihatSkema').onclick = function () { setPaparan('skema'); };
  $('panel').onsubmit = function (e) { e.preventDefault(); $('kod').blur(); };
  $('salin').onclick = function () {
    var b = this, siap = function (t) { b.textContent = t; setTimeout(function () { b.textContent = 'Salin pautan'; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { siap('Disalin'); }, function () { siap('Gagal salin'); }); else siap('Gagal salin');
  };
  $('cetak').onclick = function () { $('dialogCetak').showModal(); };
  $('batal').onclick = function () { $('dialogCetak').close(); };
  document.querySelectorAll('[data-cetak]').forEach(function (b) {
    b.onclick = function () { $('dialogCetak').close(); lukis(b.dataset.cetak); setTimeout(function () { window.print(); }, 60); };
  });
  window.addEventListener('afterprint', function () { lukis(); });
  window.addEventListener('hashchange', function () { bacaAlamat(); kemasKini(); });

  T.kod = kodBaharu(); bacaAlamat(); kemasKini();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
})();
