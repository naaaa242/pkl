const assets = [
    {
        id: 1,
        name: "Laptop",
        category: "Elektronik",
        price: 7500000,
        stock: 5,
        condition: "Baik"
    },
    {
        id: 2,
        name: "Proyektor",
        category: "Elektronik",
        price: 4500000,
        stock: 2,
        condition: "Rusak"
    },
    {
        id: 3,
        name: "Meja",
        category: "Furniture",
        price: 800000,
        stock: 10,
        condition: "Baik"
    },
    {
        id: 4,
        name: "Kursi",
        category: "Furniture",
        price: 350000,
        stock: 15,
        condition: "Baik"
    },
    {
        id: 5,
        name: "Printer",
        category: "Elektronik",
        price: 2200000,
        stock: 3,
        condition: "Perlu Perbaikan"
    }
];

console.log("=== MENCARI BARANG BERDASARKAN ID ===");

const barangDicari = assets.find(function (barang) {
    return barang.id === 2;
});

if (barangDicari !== undefined) {
    console.log("Barang ditemukan:");
    console.log(barangDicari);
} else {
    console.log("Barang tidak ditemukan!");
}

console.log("\n=== BARANG KATEGORI ELEKTRONIK ===");

const barangElektronik = assets.filter(function (barang) {
    return barang.category === "Elektronik";
});

console.log(barangElektronik);

console.log("\n=== BARANG DENGAN KONDISI RUSAK ===");

const barangRusak = assets.filter(function (barang) {
    return barang.condition === "Rusak";
});

console.log(barangRusak);

console.log("\n=== BARANG DENGAN STOK KURANG DARI 5 ===");

const stokSedikit = assets.filter(function (barang) {
    return barang.stock < 5;
});

console.log(stokSedikit);

console.log("\n=== PENGECEKAN STOK KOSONG ===");

const adaStokKosong = assets.some(function (barang) {
    return barang.stock === 0;
});

console.log("Apakah ada barang dengan stok 0? " + adaStokKosong);

console.log("\n=== PENGECEKAN HARGA BARANG ===");

const semuaHargaValid = assets.every(function (barang) {
    return barang.price > 0;
});

console.log("Apakah semua barang memiliki harga lebih dari 0? " + semuaHargaValid);