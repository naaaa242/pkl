const daftarBarang = [
{
        id: "SKL001",
        name: "Laptop",
        category: "Elektronik",
        price: 5000000,
        stock: 5,
        condition: "Baik"
    },
      {
        id: "SKL002",
        name: "Jam Dinding",
        category: "Elektronik",
        price: 150000,
        stock: 5,
        condition: "Baik"
    },  
    {
        id: "SKL003",
        name: "Spidol",
        category: "Perlengkapan Sekolah",
        price: 50000,
        stock: 5,
        condition: "Baik"
    },
    {
        id: "SKL004",
        name: "Meja",
        category: "Meubel",
        price: 3000000,
        stock: 5,
        condition: "Rusak"
    },
    {
        id: "SKL005",
        name: "Kursi",
        category: "Meubel",
        price: 2500000,
        stock: 5,
        condition: "Baik"
    },
    {
        id: "SKL006",
        name: "Papan Tulis",
        category: "Perlengkapan Sekolah",
        price: 300000,
        stock: 5,
        condition: "Baik"
    },
    {
        id: "SKL007",
        name: "Proyektor",
        category: "Elektronik",
        price: 15000000,
        stock: 5,
        condition: "Baik"
    },
      {
        id: "SKL008",
        name: "Buku",
        category: "Perlengkapan Sekolah",
        price: 5000,
        stock: 5,
        condition: "Baik"
    },

];

console.log("=== DATA INVENTARIS BARANG ===");

daftarBarang.forEach(function(barang) {
    console.log("-------------------------");
    console.log(`ID:${barang.id}`);
    console.log(`Nama: ${barang.name}`);
    console.log(`Kategori: ${barang.category}`);
    console.log(`Harga: Rp${barang.price}`);
    console.log(`Stok: ${barang.stock}`);
    console.log(`Kondisi: ${barang.condition}`);
});

daftarBarang[0].stock = 10;

daftarBarang[0].lokasi = "Ruang Komputer";

console.log("-------------------------");
console.log("Setelah Data Dirubah:");
console.log(`Nama:${daftarBarang[0].name}`);
console.log(`Stok Baru:${daftarBarang[0].stock}`);
console.log(`Lokasi: ${daftarBarang[0].lokasi}`);
console.log("-------------------------");

