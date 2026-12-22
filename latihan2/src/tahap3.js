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

console.log("=== DATA SEBELUM PERUBAHAN ===");
console.log(assets);

//function untuk mencari barang ID
function cariBarang(id) {
    for (let i = 0; i < assets.length; i++) {
        if (assets[i].id === id) {
            return assets[i];
        }
    }

    return null;
}

//function mengubah nama barang
function ubahNama(id, namaBaru) {
    const barang = cariBarang(id);

    if (barang === null) {
        console.log("Barang dengan ID " + id + " tidak ditemukan!");
        return;
    }

    barang.name = namaBaru;
    console.log("Nama barang berhasil diubah menjadi " + namaBaru);
}

//mengubah harga 
function ubahHarga(id, hargaBaru) {
    const barang = cariBarang(id);

    if (barang === null) {
        console.log("Barang dengan ID " + id + " tidak ditemukan!");
        return;
    }

    barang.price = hargaBaru;
    console.log("Harga barang berhasil diubah!");
}

//mengubah stok
function ubahStok(id, stokBaru) {
    const barang = cariBarang(id);

    if (barang === null) {
        console.log("Barang dengan ID " + id + " tidak ditemukan!");
        return;
    }

    barang.stock = stokBaru;
    console.log("Stok barang berhasil diubah!");
}

// mengubah kondisi
function ubahKondisi(id, kondisiBaru) {
    const barang = cariBarang(id);

    if (barang === null) {
        console.log("Barang dengan ID " + id + " tidak ditemukan!");
        return;
    }

    barang.condition = kondisiBaru;
    console.log("Kondisi barang berhasil diubah!");
}

console.log("\n=== PROSES PERUBAHAN DATA ===");

// ubah nama Laptop menjadi Laptop Lenovo
ubahNama(1, "Laptop Lenovo");

// Mengubah harga Laptop
ubahHarga(1, 8500000);

ubahStok(1, 8);

ubahKondisi(2, "Baik");

console.log("\n=== PENGECEKAN ID TIDAK DITEMUKAN ===");
ubahNama(10, "Monitor");

console.log("\n=== DATA SETELAH PERUBAHAN ===");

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