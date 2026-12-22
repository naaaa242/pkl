const {
    tampilkanSemuaBarang,
    tambahBarang,
    ubahBarang,
    hapusBarang,
    cariBarangNama,
    filterKategori,
    filterKondisi,
    filterStokDiBawah,
    hitungTotalStok,
    hitungTotalNilai,
    barangHargaTertinggi,
    barangStokTerendah
} = require("./data");


tampilkanSemuaBarang();


console.log("\n=== MENAMBAHKAN BARANG ===");

tambahBarang(
    6,
    "Scanner",
    "Elektronik",
    1000000,
    4,
    "Baik"
);


tambahBarang(
    6,
    "Tablet",
    "Elektronik",
    3000000,
    2,
    "Baik"
);


console.log("\n=== MENGUBAH BARANG ===");

ubahBarang(1, {
    name: "Laptop Lenovo",
    price: 8500000,
    stock: 8,
    condition: "Baik"
});


ubahBarang(10, {
    name: "Komputer"
});


console.log("\n=== MENGHAPUS BARANG ===");

hapusBarang(2);


hapusBarang(2);


cariBarangNama("Laptop");


filterKategori("Elektronik");


filterKondisi("Baik");


filterStokDiBawah(5);


hitungTotalStok();

hitungTotalNilai();

barangHargaTertinggi();

barangStokTerendah();

tampilkanSemuaBarang();