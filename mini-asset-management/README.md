# Mini Asset Management

## Deskripsi
Mini Asset Management adalah program sederhana untuk mengelola inventaris barang sekolah menggunakan JavaScript murni dan Node.js. Program berjalan melalui terminal/console dan menyimpan data dalam array of objects selama program berjalan.

Data tidak disimpan secara permanen. Jika program ditutup, perubahan data selama program berjalan akan kembali ke data awal.

## Fitur
1. Menampilkan seluruh data inventaris.
2. Menambahkan barang baru dengan ID unik.
3. Mencari barang berdasarkan ID.
4. Mengubah informasi barang.
5. Menghapus barang berdasarkan ID.
6. Memfilter barang berdasarkan kategori.
7. Memfilter barang berdasarkan kondisi.
8. Menghitung total seluruh stok barang.
9. Menghitung total nilai inventaris (harga × stok).
10. Menampilkan statistik jumlah barang berdasarkan kondisi.
11. Menampilkan daftar nama barang menggunakan `map()`.

## Struktur Project
```text
mini-asset-management/
├── README.md
└── src/
    ├── data.js
    ├── assets.js
    └── main.js
```

## Persyaratan
- Node.js sudah terpasang.
- Tidak membutuhkan database, framework, atau library eksternal.

## Cara Menjalankan
Buka terminal di folder project, lalu jalankan:
```bash
node src/main.js
```
Pilih menu yang tersedia. Masukkan `0` untuk keluar.

## Penjelasan File
- `data.js`: menyimpan data awal inventaris dalam array of objects.
- `assets.js`: berisi function untuk operasi inventaris, filter, pencarian, dan perhitungan.
- `main.js`: berisi menu utama dan input pengguna melalui terminal menggunakan modul bawaan Node.js `readline`.

## Contoh Output Statistik
```text
========== STATISTIK INVENTARIS ==========
Jumlah jenis barang : 10
Barang kondisi baik : 7
Barang kondisi rusak: 3
Total seluruh stok  : 98
Nilai inventaris    : Rp82.900.000
==========================================
```

## Materi JavaScript yang Digunakan
- Variabel dan tipe data.
- Conditional (`if/else` dan `switch`).
- Perulangan (`while` dan `forEach`).
- Array dan object.
- Function, parameter, dan return.
- Array methods: `forEach()`, `map()`, `filter()`, `find()`, `findIndex()`, `some()`, `reduce()`, dan `push()`.
- Callback function.
- Module `require()` dan `module.exports`.
- Input terminal menggunakan modul bawaan Node.js `readline`.

## Catatan
- ID barang tidak boleh sama.
- Harga dan stok harus berupa angka yang tidak negatif.
- Kondisi barang hanya boleh `Baik` atau `Rusak`.
- Data hanya tersimpan selama program berjalan.
- Setiap tahap pengerjaan sebaiknya memiliki commit Git tersendiri sesuai ketentuan modul.
