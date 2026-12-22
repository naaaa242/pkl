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

console.log("=== DATA SEBELUM PENGHAPUSAN ===");
console.log(assets);

function hapusBarang(id) {

    // Mencari index barang berdasarkan ID
    let index = -1;

    for (let i = 0; i < assets.length; i++) {
        if (assets[i].id === id) {
            index = i;
            break;
        }
    }

    // Mengecek apakah ID ditemukan
    if (index === -1) {
        console.log("Barang dengan ID " + id + " tidak ditemukan!");
        return;
    }

    const barangDihapus = assets[index];

    assets.splice(index, 1);

    console.log(
        "Barang " + barangDihapus.name +
        " dengan ID " + id +
        " berhasil dihapus!"
    );
}

console.log("\n=== PROSES PENGHAPUSAN DATA ===");

hapusBarang(2);

console.log("\n=== PENGUJIAN PENGHAPUSAN ID YANG SAMA ===");

hapusBarang(2);
hapusBarang(2);

console.log("\n=== DATA SETELAH PENGHAPUSAN ===");

for (let i = 0; i < assets.length; i++) {
    console.log(
        "ID: " + assets[i].id +
        ", Nama: " + assets[i].name +
        ", Kategori: " + assets[i].category +
        ", Harga: " + assets[i].price +
        ", Stok: " + assets[i].stock +
        ", Kondisi: " + assets[i].condition
    );
}

console.log("\nJumlah barang tersisa: " + assets.length);