# Penjana Latihan Matematik

Jana set latihan **Rumus Algebra Tingkatan 2** bersama skema jawapan langkah demi langkah, sedia untuk dicetak atau disimpan sebagai PDF.

**Buka online:** https://aqifwaarith12.github.io/penjana-latihan-matematik/

## Simpan dalam laptop

[Muat turun ZIP](https://github.com/aqifwaarith12/penjana-latihan-matematik/archive/refs/heads/main.zip), klik kanan dan pilih **Extract All**, kemudian buka `index.html`. Tiada pemasangan dan tiada internet diperlukan.

## Cara guna

1. Pilih kemahiran A hingga G dan bilangan soalan (5 hingga 50).
2. Tekan **Jana soalan baharu** sehingga anda suka set itu.
3. Tekan **Cetak atau simpan PDF**, kemudian pilih soalan, skema atau kedua-duanya.

**Kod set** dicetak di hujung kertas. Kod, kemahiran dan bilangan yang sama menghasilkan soalan yang sama, jadi skema boleh dibuka semula pada bila-bila masa.

## Untuk pembangun

HTML, CSS dan JavaScript biasa tanpa langkah binaan. Ujian memerlukan Node.js:

```
node ujian/uji.js
```

| Fail | Kandungan |
|---|---|
| `js/mate.js` | Baca ungkapan, papar formula, kira nilai |
| `js/rumus-algebra.js` | Templat soalan dan langkah skema |
| `js/aplikasi.js` | Antara muka dan kertas |
| `ujian/uji.js` | Semakan automatik jawapan |

## Tambah topik atau templat

Tambah templat dalam objek `T` di `js/rumus-algebra.js`, kemudian jalankan ujian. Ujian menyelesaikan semula setiap soalan dengan nilai rawak dan gagal jika mana-mana langkah tidak setara.

Fon dalam `fon/` menggunakan SIL Open Font License; teks lesen disertakan.
