# Penjana Latihan Matematik

- Semua teks antara muka dalam Bahasa Melayu.
- Mesti boleh dibuka terus daripada `index.html` tanpa internet: guna `<script>` biasa, jangan guna modul ES, `fetch` fail tempatan atau CDN.
- Formula ditulis sebagai teks (`(x + 3)^2`, `sqrt(y/2)`) dan dipapar melalui `Mate.papar`. Dalam ayat, letak antara `$...$`.
- `js/mate.js` sama dalam repo `penjana-latihan-matematik` dan `pengesan-salah-konsep`. Jika diubah, kemas kini kedua-duanya.
- Jalankan `node ujian/uji.js` dan `node ujian/uji-topik.js` selepas mengubah soalan. Jangan push jika ada yang gagal.
- Fail baharu yang diperlukan aplikasi perlu ditambah dalam senarai `FAIL` di `sw.js`.
- Semua 35 bab KSSM Tingkatan 1 hingga 3 ada. Bab ditulis dalam `js/tingkatan1.js` hingga `tingkatan3.js`, kecuali Rumus Algebra dalam `js/rumus-algebra.js`.
- Setiap templat mesti ada `semak` yang mengira jawapan dengan cara lain daripada skema.
- Jangan ubah susunan templat atau panggilan rawak sesuka hati: kod set lama akan menghasilkan soalan berbeza.
- Maksimum 50 soalan bagi satu set.
- Repo ini public. Jangan masukkan nama murid, data pembeli, modul berbayar atau kunci rahsia.
