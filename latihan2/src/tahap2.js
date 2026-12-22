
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

// function menambahkan barang
function tambahBarang(id, name, category, price, stock, condition) {

    
    let idSudahAda = false;

    for (let i = 0; i < assets.length; i++) {
        if (assets[i].id === id) {
            idSudahAda = true;
            break;
        }
    }

    if (idSudahAda) {
        console.log("Gagal! ID " + id + " sudah digunakan.");
        return;
    }

    // Menambahkan object baru
    assets.push({
        id: id,
        name: name,
        category: category,
        price: price,
        stock: stock,
        condition: condition
    });

    console.log(name + " berhasil ditambahkan!");
}

// Menambahkan barang baru
console.log("=== PROSES PENAMBAHAN BARANG ===");

tambahBarang(6, "Komputer", "Elektronik", 6000000, 4, "Baik");

tambahBarang(7, "Lemari", "Furniture", 1500000, 6, "Baik");

tambahBarang(8, "Scanner", "Elektronik", 1800000, 2, "Baik");

// 
console.log("\n=== PENGECEKAN ID DUPLIKAT ===");
tambahBarang(6, "Tablet", "Elektronik", 3000000, 3, "Baik");

// seluruh data penambahan
console.log("\n=== DATA INVENTARIS SETELAH PENAMBAHAN ===");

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

// Menampilkan seluruh barang
console.log("\nJumlah seluruh barang: " + assets.length);