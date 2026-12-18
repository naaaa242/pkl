const daftarBarang = [
    {
        id: "BRG001",
        name: "Laptop",
        category: "Elektronik",
        price: 5000000,
        stock: 5,
        condition: "Baik"
    },
    {
        id: "BRG002",
        name: "Printer",
        category: "Elektronik",
        price: 1500000,
        stock: 3,
        condition: "Baik"
    },
    {
        id: "BRG003",
        name: "Meja",
        category: "Furniture",
        price: 750000,
        stock: 10,
        condition: "Rusak"
    }
];


function tampilkanBarang() {
    console.log("=== DAFTAR INVENTARIS ===");

    daftarBarang.forEach(function(barang) {
        console.log("-------------------------");
        console.log(`ID: ${barang.id}`);
        console.log(`Nama: ${barang.name}`);
        console.log(`Kategori: ${barang.category}`);
        console.log(`Harga: Rp${barang.price}`);
        console.log(`Stok: ${barang.stock}`);
        console.log(`Kondisi: ${barang.condition}`);
    });

    console.log("-------------------------");
}


function tambahBarang(barang) {
    daftarBarang.push(barang);
    return "Barang berhasil ditambahkan!";
}


function cariBarang(id) {
    return daftarBarang.find(function(barang) {
        return barang.id === id;
    });
}


function ubahBarang(id, stokBaru) {
    const barang = cariBarang(id);

    if (barang) {
        barang.stock = stokBaru;
        return "Data barang berhasil diubah!";
    } else {
        return "Barang tidak ditemukan!";
    }
}


function hapusBarang(id) {
    const index = daftarBarang.findIndex(function(barang) {
        return barang.id === id;
    });

    if (index !== -1) {
        daftarBarang.splice(index, 1);
        return "Barang berhasil dihapus!";
    } else {
        return "Barang tidak ditemukan!";
    }
}


console.log(tambahBarang({
    id: "BRG004",
    name: "Kursi",
    category: "Furniture",
    price: 350000,
    stock: 15,
    condition: "Baik"
}));

console.log("-------------------------");

console.log("Hasil Pencarian:");
console.log(cariBarang("BRG002"));

console.log("-------------------------");

console.log(ubahBarang("BRG001", 10));

console.log("-------------------------");

console.log(hapusBarang("BRG003"));

console.log("-------------------------");

tampilkanBarang();

const hitungTotalStok = () => {
    return daftarBarang.reduce(function(total, barang) {
        return total + barang.stock;
    }, 0);
};

console.log(`Total Stok Barang: ${hitungTotalStok()}`);