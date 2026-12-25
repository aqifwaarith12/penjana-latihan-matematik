# Penjana Latihan Matematik

Jana set latihan **Matematik KSSM Tingkatan 1 hingga 3**, meliputi semua 35 bab, bersama skema jawapan langkah demi langkah, sedia untuk dicetak atau disimpan sebagai PDF.

**Buka online:** https://aqifwaarith12.github.io/penjana-latihan-matematik/

## Simpan dalam laptop

[Muat turun ZIP](https://github.com/aqifwaarith12/penjana-latihan-matematik/archive/refs/heads/main.zip), klik kanan dan pilih **Extract All**, kemudian buka `index.html`. Tiada pemasangan dan tiada internet diperlukan.

## Cara guna

1. Pilih topik, kemahiran dan bilangan soalan (5 hingga 50).
2. Tekan **Jana soalan baharu** sehingga anda suka set itu.
3. Tekan **Cetak atau simpan PDF**, kemudian pilih soalan, skema atau kedua-duanya.

**Kod set** dicetak di hujung kertas. Topik, kod, kemahiran dan bilangan yang sama menghasilkan soalan yang sama, jadi skema boleh dibuka semula pada bila-bila masa.

## Untuk pembangun

HTML, CSS dan JavaScript biasa tanpa langkah binaan. Ujian memerlukan Node.js:

```
node ujian/uji.js
node ujian/uji-topik.js
```

| Fail | Kandungan |
|---|---|
| `js/mate.js` | Baca ungkapan, papar formula, kira nilai |
| `js/bantu.js` | Nombor, rajah dan penjana set yang dikongsi semua topik |
| `js/tingkatan1.js`, `tingkatan2.js`, `tingkatan3.js` | Templat soalan dan skema mengikut bab |
| `js/rumus-algebra.js` | Tingkatan 2 Bab 3 |
| `js/aplikasi.js` | Antara muka dan kertas |
| `ujian/` | Semakan automatik |

Tambah templat dalam `B.daftar(tingkatan, bab, tajuk, kemahiran)`. Bentuk satu soalan diterangkan di awal `js/bantu.js`. Ujian mengira semula setiap persamaan dalam skema dan memastikan 50 soalan boleh dijana bagi setiap kemahiran tanpa ulangan.

Fon dalam `fon/` menggunakan SIL Open Font License; teks lesen disertakan.
