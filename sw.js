/* Simpan aplikasi dalam peranti supaya boleh dibuka tanpa internet.
   Rangkaian didahulukan, jadi versi terkini dipakai apabila ada internet. */
var STOR = 'penjana-latihan-matematik-v2';
var FAIL = ["./", "index.html", "gaya.css", "js/mate.js", "js/aplikasi.js", "fon/stix-math.woff2", "ikon.svg", "ikon-192.png", "ikon-512.png", "manifest.webmanifest", "js/bantu.js", "js/tingkatan1.js", "js/tingkatan2.js", "js/tingkatan3.js", "js/rumus-algebra.js", "fon/atkinson.woff2", "fon/stix-teks.woff2", "fon/stix-teks-tebal.woff2"];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(STOR).then(function (c) { return c.addAll(FAIL); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf('penjana-latihan-matematik-') === 0 && n !== STOR; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var s = r.clone(); e.waitUntil(caches.open(STOR).then(function (c) { return c.put(e.request, s); })); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
