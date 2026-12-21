# Mini Asset Management

## Deskripsi
Mini Asset Management adalah program sederhana untuk mengelola inventaris barang sekolah menggunakan JavaScript murni dan Node.js. Program berjalan melalui terminal/console dan menyimpan data dalam array of objects selama program berjalan.

Data tidak disimpan secara permanen. Jika program ditutup, perubahan data yang dilakukan selama program berjalan akan kembali ke data awal saat program dijalankan lagi.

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

## Struktur Project

```text
latihan1/
├── README.md
└── src/
    ├── assets.js
    ├── data.js
    ├── main.js
    ├── tahap1.js
    ├── tahap2.js
    ├── tahap3.js
    ├── tahap4.js
    ├── tahap5.js
    └── tahap6.js

## Persyaratan
- Node.js sudah terpasang.
- Tidak membutuhkan database, framework, atau library eksternal.

## Cara Menjalankan
1. Buka folder project di terminal.
2. Jalankan perintah berikut:

```bash
node src/main.js
```

3. Pilih menu sesuai kebutuhan.
4. Masukkan data ketika program meminta input.
5. Pilih `0` untuk keluar dari program.

## Penjelasan File
- `data.js`: berisi data awal inventaris dalam bentuk array of objects.
- `assets.js`: berisi function untuk menampilkan, menambah, mencari, mengubah, menghapus, memfilter, dan menghitung data barang.
- `main.js`: berisi menu utama dan proses input pengguna melalui terminal.

## Contoh Output

```text
======================================
       MINI ASSET MANAGEMENT
======================================
1. Tampilkan seluruh inventaris
2. Tambah barang
3. Cari barang berdasarkan ID
4. Ubah informasi barang
5. Hapus barang
6. Filter berdasarkan kategori
7. Filter berdasarkan kondisi
8. Tampilkan statistik inventaris
0. Keluar
--------------------------------------
Pilih menu: 8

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
- Array methods: `forEach()`, `filter()`, `find()`, `findIndex()`, `some()`, `reduce()`, dan `push()`.
- Callback function.
- Module `require()` dan `module.exports`.
- Input terminal menggunakan modul bawaan Node.js `readline`.

## Catatan
- ID barang tidak boleh sama.
- Harga dan stok harus berupa angka yang tidak negatif.
- Kondisi barang hanya boleh `Baik` atau `Rusak`.
- Data hanya tersimpan selama program berjalan.
- Pastikan setiap tahap pengerjaan memiliki commit Git tersendiri sesuai ketentuan modul tugas.
