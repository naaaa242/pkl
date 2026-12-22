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

console.log("=== SELURUH NAMA BARANG ===");

assets.forEach(function (barang) {
    console.log(barang.name);
});

// Membuat array map()
console.log("\n=== ARRAY NAMA BARANG ===");

const namaBarang = assets.map(function (barang) {
    return barang.name;
});

console.log(namaBarang);

console.log("\n=== TOTAL NILAI STOK SETIAP BARANG ===");

const nilaiStok = assets.map(function (barang) {
    return {
        name: barang.name,
        totalNilaiStok: barang.price * barang.stock
    };
});

console.log(nilaiStok);

// reduce()
console.log("\n=== TOTAL SELURUH STOK ===");

const totalStok = assets.reduce(function (total, barang) {
    return total + barang.stock;
}, 0);

console.log("Total seluruh stok: " + totalStok);

console.log("\n=== TOTAL NILAI INVENTARIS ===");

const totalInventaris = assets.reduce(function (total, barang) {
    return total + (barang.price * barang.stock);
}, 0);

console.log("Total nilai inventaris: Rp" + totalInventaris.toLocaleString("id-ID"));

console.log("\n=== JUMLAH BARANG BERDASARKAN KATEGORI ===");

const jumlahKategori = assets.reduce(function (hasil, barang) {

    if (hasil[barang.category] === undefined) {
        hasil[barang.category] = 0;
    }

    hasil[barang.category]++;

    return hasil;

}, {});

console.log(jumlahKategori);
console.log("\n=== RINGKASAN DATA INVENTARIS ===");

console.log("Jumlah jenis barang: " + assets.length);
console.log("Total seluruh stok: " + totalStok);
console.log("Total nilai inventaris: Rp" + totalInventaris.toLocaleString("id-ID"));