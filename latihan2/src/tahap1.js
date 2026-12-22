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

console.log("=== DATA SELURUH INVENTARIS ===");
console.log(assets);

console.log("\n=== NAMA BARANG PERTAMA ===");
console.log(assets[0].name);

console.log("\n=== HARGA BARANG KEDUA ===");
console.log(assets[1].price);

console.log("\n=== KONDISI BARANG KETIGA ===");
console.log(assets[2].condition);

console.log("\n=== SELURUH NAMA BARANG ===");

for (let i = 0; i < assets.length; i++) {
    console.log(assets[i].name);
}
console.log("\n=== NAMA, KATEGORI, DAN STOK BARANG ===");

for (let i = 0; i < assets.length; i++) {
    console.log(
        "Nama Barang: " + assets[i].name +
        ", Kategori: " + assets[i].category +
        ", Stok: " + assets[i].stock
    );
}
console.log("\n=== JUMLAH DATA INVENTARIS ===");
console.log("Jumlah seluruh barang: " + assets.length);