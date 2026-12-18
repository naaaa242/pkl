
const barang = [
    {
        nama: "Laptop",
        kode: "BRG001",
        harga: 5000000,
        kondisi: "Baik"
    },
    {
        nama: "Spidol",
        kode: "BRG002",
        harga: 150000,
        kondisi: "Baik"
    },
    {
        nama: "Meja",
        kode: "BRG003",
        harga: 750000,
        kondisi: "Rusak"
    }
];

console.log("=== DATA INVENTARIS BARANG ===");

for (let i = 0; i < barang.length; i++) {
    console.log("-------------------------");
    console.log(`Nama: ${barang[i].nama}`);
    console.log(`Kode: ${barang[i].kode}`);

    
    if (barang[i].kondisi === "Baik") {
        console.log("Status: Layak Digunakan");
    } else {
        console.log("Status: Perlu Diperbaiki");
    }

    if (barang[i].harga < 1000000) {
        console.log("Kategori Harga: Murah");
    } else if (barang[i].harga <= 5000000) {
        console.log("Kategori Harga: Sedang");
    } else {
        console.log("Kategori Harga: Mahal");
    }
}

console.log("-------------------------");


const pilihan = 1;

switch (pilihan) {
    case 1:
        console.log("Menu: Tampilkan Barang");
        break;
    case 2:
        console.log("Menu: Tambah Barang");
        break;
    case 3:
        console.log("Menu: Hapus Barang");
        break;
    default:
        console.log("Menu Tidak Tersedia");
}


console.log("-------------------------");
console.log("Daftar Nama Barang:");

let nomor = 0;

while (nomor < barang.length) {
    console.log(`${nomor + 1}. ${barang[nomor].nama}`);
    nomor++;
}

console.log("-------------------------");