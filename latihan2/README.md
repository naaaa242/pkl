Program ini dibuat menggunakan JavaScript dan Node.js dengan struktur data Array of Objects.

Tujuan project ini adalah mengelola data inventaris melalui beberapa operasi, seperti menampilkan, menambahkan, mengubah, menghapus, mencari, menyaring, dan menghitung data barang.

2. Struktur Folder

latihan2/
├── README.md
└── src/
    ├── data.js
    ├── assets.js
    └── main.js
    ├── tahap1.js
    ├── tahap2.js
    └── tahap3.js
    ├── tahap4.js
    ├── tahap5.js
    └── tahap6.js

3. Penjelasan File

A. assets.js

Berisi data awal inventaris sekolah yang disimpan dalam Array of Objects.

Setiap barang memiliki properti:

id

name

category

price

stock

condition

B. data.js

Berisi kumpulan function untuk melakukan manipulasi dan pengolahan data inventaris.

Function yang digunakan:

tampilkanBarang()

tampilkanSemuaBarang()

tambahBarang()

ubahBarang()

hapusBarang()

cariBarangNama()

filterKategori()

filterKondisi()

filterStokDiBawah()

hitungTotalStok()

hitungTotalNilai()

barangHargaTertinggi()

barangStokTerendah()

C. main.js

Berfungsi sebagai file utama untuk menjalankan dan menguji seluruh function yang telah dibuat pada data.js.

File ini memanggil function untuk menampilkan, menambah, mengubah, menghapus, mencari, menyaring, dan menghitung data inventaris.

4. Fitur Program

Menampilkan seluruh barang inventaris.

Menambahkan barang baru.

Mencegah penambahan ID yang duplikat.

Mengubah informasi barang berdasarkan ID.

Menghapus barang berdasarkan ID.

Mencari barang berdasarkan nama.

Menampilkan barang berdasarkan kategori.

Menampilkan barang berdasarkan kondisi.

Menampilkan barang dengan stok di bawah jumlah tertentu.

Menghitung total stok seluruh barang.

Menghitung total nilai seluruh inventaris.

Menampilkan barang dengan harga tertinggi.

Menampilkan barang dengan stok terendah.

Menangani ID barang yang tidak ditemukan.

5. Materi JavaScript yang Digunakan

Array of Objects: menyimpan kumpulan data inventaris.
Function: membuat fungsi untuk setiap operasi.
push(): menambahkan data baru.
find(): mencari barang berdasarkan ID.
findIndex(): mencari posisi barang dalam array.
splice(): menghapus data.
filter(): menyaring data berdasarkan kondisi.
forEach(): menampilkan seluruh data.
reduce(): menghitung total stok dan nilai inventaris.
Object.assign(): memperbarui properti object.
module.exports: mengekspor data dan function.
require(): menghubungkan file JavaScript.

6. Cara Menjalankan Program

Pastikan Node.js sudah terpasang di komputer.

Buka terminal.

Masuk ke folder tahap7.

Jalankan perintah berikut:

node main.js

Program akan menjalankan seluruh pengujian dan menampilkan hasilnya melalui console.log().

7. Hasil Pengujian

Setelah seluruh operasi dijalankan, hasil akhir data inventaris adalah:

Keterangan
Hasil

Jumlah barang
5

Total stok
40

Total nilai inventaris
Rp91.850.000

Harga tertinggi
Laptop Lenovo

Stok terendah
Printer

Pengujian juga memastikan bahwa ID duplikat tidak dapat ditambahkan dan operasi terhadap ID yang tidak ditemukan akan menampilkan pesan pemberitahuan.

8. Kesimpulan

Pada Tahap 7, seluruh materi JavaScript dari tahap sebelumnya diterapkan dalam satu program pengelolaan inventaris sekolah.

Program menggunakan Array of Objects sebagai tempat penyimpanan data dan function untuk memisahkan setiap operasi agar kode lebih terstruktur dan mudah dipahami.

Dengan menyelesaikan tahap ini, diharapkan dapat memahami cara menyimpan, mengakses, menambah, mengubah, menghapus, mencari, menyaring, dan mengolah data menggunakan JavaScript dan Node.js.