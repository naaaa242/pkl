const daftarBarang = [
    {
        id: "BRG001",
        name: "Laptop",
        price: 5000000,
        stock: 5,
        condition: "Baik"
    },
    {
        id: "BRG002",
        name: "Printer",
        price: 1500000,
        stock: 3,
        condition: "Baik"
    },
    {
        id: "BRG003",
        name: "Meja",
        price: 750000,
        stock: 10,
        condition: "Rusak"
    },
    {
        id: "BRG004",
        name: "Kursi",
        price: 350000,
        stock: 0,
        condition: "Baik"
    },
    {
        id: "BRG005",
        name: "Proyektor",
        price: 4500000,
        stock: 2,
        condition: "Rusak"
    }
];

console.log("=== SELURUH DATA BARANG ===");

daftarBarang.forEach(function(barang) {
    console.log("-------------------------");
    console.log(`ID: ${barang.id}`);
    console.log(`Nama: ${barang.name}`);
    console.log(`Harga: Rp${barang.price}`);
    console.log(`Stok: ${barang.stock}`);
    console.log(`Kondisi: ${barang.condition}`);
});


console.log("-------------------------");
console.log("=== NAMA BARANG ===");

const namaBarang = daftarBarang.map(function(barang) {
    return barang.name;
});

console.log(namaBarang);


console.log("-------------------------");
console.log("=== BARANG KONDISI RUSAK ===");

const barangRusak = daftarBarang.filter(function(barang) {
    return barang.condition === "Rusak";
});

barangRusak.forEach(barang => {
    console.log(barang.name);
});


console.log("-------------------------");
console.log("=== CARI BARANG ===");

const cariBarang = daftarBarang.find(function(barang) {
    return barang.id === "BRG002";
});

if (cariBarang) {
    console.log(`Barang ditemukan: ${cariBarang.name}`);
} else {
    console.log("Barang tidak ditemukan");
}


console.log("-------------------------");
console.log("=== CEK STOK BARANG ===");

const stokKosong = daftarBarang.some(function(barang) {
    return barang.stock === 0;
});

console.log(`Apakah ada barang dengan stok 0? ${stokKosong}`);


console.log("-------------------------");
console.log("=== TOTAL NILAI INVENTARIS ===");

const totalNilai = daftarBarang.reduce(function(total, barang) {
    return total + (barang.price * barang.stock);
}, 0);

console.log(`Total Nilai Inventaris: Rp${totalNilai}`);

console.log("-------------------------");