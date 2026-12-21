// Data awal inventaris barang sekolah
// Data disimpan dalam array of objects.

const daftarBarang = [
    { id: "BRG001", name: "Laptop", category: "Elektronik", price: 5000000, stock: 10, condition: "Baik", location: "Ruang Komputer" },
    { id: "BRG002", name: "Printer", category: "Elektronik", price: 1500000, stock: 3, condition: "Baik", location: "Ruang TU" },
    { id: "BRG003", name: "Meja", category: "Furniture", price: 750000, stock: 8, condition: "Rusak", location: "Ruang Kelas" },
    { id: "BRG004", name: "Kursi", category: "Furniture", price: 250000, stock: 20, condition: "Baik", location: "Ruang Kelas" },
    { id: "BRG005", name: "Proyektor", category: "Elektronik", price: 3500000, stock: 2, condition: "Baik", location: "Ruang Multimedia" },
    { id: "BRG006", name: "Papan Tulis", category: "Peralatan Kelas", price: 600000, stock: 5, condition: "Baik", location: "Ruang Kelas" },
    { id: "BRG007", name: "Speaker", category: "Elektronik", price: 850000, stock: 0, condition: "Rusak", location: "Gudang" },
    { id: "BRG008", name: "Buku", category: "Alat Tulis", price: 50000, stock: 40, condition: "Baik", location: "Perpustakaan" },
    { id: "BRG009", name: "Lemari", category: "Furniture", price: 1200000, stock: 4, condition: "Rusak", location: "Ruang Guru" },
    { id: "BRG010", name: "Jam Dinding", category: "Peralatan Kelas", price: 100000, stock: 6, condition: "Baik", location: "Ruang Kelas" }
];

module.exports = daftarBarang;
