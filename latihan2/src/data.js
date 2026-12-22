
const assets = require("./assets");


function tampilkanBarang(data) {
    if (data.length === 0) {
        console.log("Data barang tidak ditemukan.");
        return;
    }

    data.forEach(function (barang) {
        console.log(
            `ID: ${barang.id} | ` +
            `Nama: ${barang.name} | ` +
            `Kategori: ${barang.category} | ` +
            `Harga: Rp${barang.price.toLocaleString("id-ID")} | ` +
            `Stok: ${barang.stock} | ` +
            `Kondisi: ${barang.condition}`
        );
    });
}

function tampilkanSemuaBarang() {
    console.log("\n=== SELURUH DATA INVENTARIS ===");
    tampilkanBarang(assets);
}


function tambahBarang(id, name, category, price, stock, condition) {
    const barangSudahAda = assets.find(function (barang) {
        return barang.id === id;
    });

    if (barangSudahAda) {
        console.log(`Gagal! ID ${id} sudah digunakan.`);
        return;
    }

    const barangBaru = {
        id: id,
        name: name,
        category: category,
        price: price,
        stock: stock,
        condition: condition
    };

    assets.push(barangBaru);

    console.log(`Barang ${name} berhasil ditambahkan.`);
}


function ubahBarang(id, dataBaru) {
    const barang = assets.find(function (item) {
        return item.id === id;
    });

    if (!barang) {
        console.log(`Barang dengan ID ${id} tidak ditemukan.`);
        return;
    }

    Object.assign(barang, dataBaru);

    console.log(`Data barang ID ${id} berhasil diperbarui.`);
}


function hapusBarang(id) {
    const index = assets.findIndex(function (barang) {
        return barang.id === id;
    });

    if (index === -1) {
        console.log(`Barang dengan ID ${id} tidak ditemukan.`);
        return;
    }

    const barangDihapus = assets.splice(index, 1);

    console.log(`Barang ${barangDihapus[0].name} berhasil dihapus.`);
}


function cariBarangNama(nama) {
    const hasil = assets.filter(function (barang) {
        return barang.name.toLowerCase().includes(nama.toLowerCase());
    });

    console.log(`\n=== HASIL PENCARIAN: ${nama} ===`);
    tampilkanBarang(hasil);
}

function filterKategori(kategori) {
    const hasil = assets.filter(function (barang) {
        return barang.category.toLowerCase() === kategori.toLowerCase();
    });

    console.log(`\n=== KATEGORI: ${kategori} ===`);
    tampilkanBarang(hasil);
}


function filterKondisi(kondisi) {
    const hasil = assets.filter(function (barang) {
        return barang.condition.toLowerCase() === kondisi.toLowerCase();
    });

    console.log(`\n=== KONDISI: ${kondisi} ===`);
    tampilkanBarang(hasil);
}


function filterStokDiBawah(jumlah) {
    const hasil = assets.filter(function (barang) {
        return barang.stock < jumlah;
    });

    console.log(`\n=== STOK DI BAWAH ${jumlah} ===`);
    tampilkanBarang(hasil);
}


function hitungTotalStok() {
    const total = assets.reduce(function (jumlah, barang) {
        return jumlah + barang.stock;
    }, 0);

    console.log("\n=== TOTAL STOK ===");
    console.log(`Total stok: ${total}`);
}


function hitungTotalNilai() {
    const total = assets.reduce(function (jumlah, barang) {
        return jumlah + (barang.price * barang.stock);
    }, 0);

    console.log("\n=== TOTAL NILAI INVENTARIS ===");
    console.log(`Total nilai: Rp${total.toLocaleString("id-ID")}`);
}


function barangHargaTertinggi() {
    if (assets.length === 0) {
        console.log("Data inventaris kosong.");
        return;
    }

    const tertinggi = assets.reduce(function (hasil, barang) {
        return barang.price > hasil.price ? barang : hasil;
    });

    console.log("\n=== HARGA TERTINGGI ===");
    tampilkanBarang([tertinggi]);
}

function barangStokTerendah() {
    if (assets.length === 0) {
        console.log("Data inventaris kosong.");
        return;
    }

    const terendah = assets.reduce(function (hasil, barang) {
        return barang.stock < hasil.stock ? barang : hasil;
    });

    console.log("\n=== STOK TERENDAH ===");
    tampilkanBarang([terendah]);
}
module.exports = {
    tampilkanBarang,
    tampilkanSemuaBarang,
    tambahBarang,
    ubahBarang,
    hapusBarang,
    cariBarangNama,
    filterKategori,
    filterKondisi,
    filterStokDiBawah,
    hitungTotalStok,
    hitungTotalNilai,
    barangHargaTertinggi,
    barangStokTerendah
};