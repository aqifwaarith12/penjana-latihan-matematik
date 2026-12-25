# Penjana Latihan Matematik

- Semua teks antara muka dalam Bahasa Melayu.
- Mesti boleh dibuka terus daripada `index.html` tanpa internet: guna `<script>` biasa, jangan guna modul ES, `fetch` fail tempatan atau CDN.
- Formula ditulis sebagai teks (`(x + 3)^2`, `sqrt(y/2)`) dan dipapar melalui `Mate.papar`. Dalam ayat, letak antara `$...$`.
- `js/mate.js` sama dalam repo `penjana-latihan-matematik` dan `pengesan-salah-konsep`. Jika diubah, kemas kini kedua-duanya.
- Jalankan `node ujian/uji.js` selepas mengubah soalan. Jangan push jika ada yang gagal.
- Fail baharu yang diperlukan aplikasi perlu ditambah dalam senarai `FAIL` di `sw.js`.
- Topik semasa: Rumus Algebra sahaja. Topik baharu dibuat sebagai fail sendiri dalam `js/` dengan bentuk eksport yang sama; `js/aplikasi.js` kini membaca `Topik[0]`, jadi pemilih topik perlu ditambah apabila ada topik kedua.
- Maksimum 50 soalan bagi satu set.
- Repo ini public. Jangan masukkan nama murid, data pembeli, modul berbayar atau kunci rahsia.
