const barang1 = {
    nama: "Laptop",
    kode: "BRG001",
    kategori: "Elektronik",
    harga: 5000000,
    kondisi: "Baik"
};


const barang2 = {
    nama: "Spidol",
    kode: "BRG002",
    kategori: "Perlengkapan Sekolah",
    harga: 1500000,
    kondisi: "Baik"
};


const barang3 = {
    nama: "Kursi",
    kode: "BRG003",
    kategori: "Meubel",
    harga: 250000,
    kondisi: "Rusak"
};


console.log("-------------------------");
console.log(`Nama: ${barang1.nama}`);
console.log(`Kode: ${barang1.kode}`);
console.log(`Kategori: ${barang1.kategori}`);
console.log(`Harga: Rp${barang1.harga}`);
console.log(`Kondisi: ${barang1.kondisi}`);

console.log("-------------------------");
console.log(`Nama: ${barang2.nama}`);
console.log(`Kode: ${barang2.kode}`);
console.log(`Kategori: ${barang2.kategori}`);
console.log(`Harga: Rp${barang2.harga}`);
console.log(`Kondisi: ${barang2.kondisi}`);

console.log("-------------------------");
console.log(`Nama: ${barang3.nama}`);
console.log(`Kode: ${barang3.kode}`);
console.log(`Kategori: ${barang3.kategori}`);
console.log(`Harga: Rp${barang3.harga}`);
console.log(`Kondisi: ${barang3.kondisi}`);

console.log("-------------------------");


const totalHarga = barang1.harga + barang2.harga + barang3.harga;

console.log(`Total Harga: Rp${totalHarga}`);