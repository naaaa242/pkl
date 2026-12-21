// Kumpulan function untuk mengelola inventaris barang.

function tampilkanBarang(daftarBarang) {
    console.log("\n========== DAFTAR INVENTARIS ==========");

    if (daftarBarang.length === 0) {
        console.log("Data barang masih kosong.");
        return;
    }

    daftarBarang.forEach(function (barang, index) {
        console.log(`\n${index + 1}. ${barang.name}`);
        console.log(`ID        : ${barang.id}`);
        console.log(`Kategori  : ${barang.category}`);
        console.log(`Harga     : Rp${barang.price.toLocaleString("id-ID")}`);
        console.log(`Stok      : ${barang.stock}`);
        console.log(`Kondisi   : ${barang.condition}`);
        console.log(`Lokasi    : ${barang.location}`);
        console.log("---------------------------------------");
    });
}

function tambahBarang(daftarBarang, barangBaru) {
    const idSudahAda = daftarBarang.some(function (barang) {
        return barang.id === barangBaru.id;
    });

    if (idSudahAda) {
        return "Gagal! ID barang sudah digunakan.";
    }

    if (
        barangBaru.id === "" ||
        barangBaru.name === "" ||
        barangBaru.category === "" ||
        barangBaru.location === "" ||
        !Number.isFinite(barangBaru.price) ||
        !Number.isInteger(barangBaru.stock) ||
        barangBaru.price < 0 ||
        barangBaru.stock < 0 ||
        (barangBaru.condition !== "Baik" && barangBaru.condition !== "Rusak")
    ) {
        return "Gagal! Data barang tidak valid.";
    }

    daftarBarang.push(barangBaru);
    return "Barang berhasil ditambahkan.";
}

function cariBarang(daftarBarang, id) {
    return daftarBarang.find(function (barang) {
        return barang.id.toLowerCase() === id.toLowerCase();
    });
}

function ubahBarang(daftarBarang, id, dataBaru) {
    const barang = cariBarang(daftarBarang, id);

    if (!barang) {
        return "Barang dengan ID tersebut tidak ditemukan.";
    }

    // Validasi dilakukan sebelum data diubah agar tidak terjadi perubahan setengah jalan.
    if (dataBaru.price !== undefined &&
        (!Number.isFinite(dataBaru.price) || dataBaru.price < 0)) {
        return "Harga tidak valid.";
    }

    if (dataBaru.stock !== undefined &&
        (!Number.isInteger(dataBaru.stock) || dataBaru.stock < 0)) {
        return "Stok tidak valid.";
    }

    if (dataBaru.condition !== undefined &&
        dataBaru.condition !== "Baik" && dataBaru.condition !== "Rusak") {
        return "Kondisi harus Baik atau Rusak.";
    }

    if (dataBaru.name !== undefined && dataBaru.name.trim() !== "") {
        barang.name = dataBaru.name;
    }

    if (dataBaru.category !== undefined && dataBaru.category.trim() !== "") {
        barang.category = dataBaru.category;
    }

    if (dataBaru.price !== undefined) {
        barang.price = dataBaru.price;
    }

    if (dataBaru.stock !== undefined) {
        barang.stock = dataBaru.stock;
    }

    if (dataBaru.condition !== undefined) {
        barang.condition = dataBaru.condition;
    }

    if (dataBaru.location !== undefined && dataBaru.location.trim() !== "") {
        barang.location = dataBaru.location;
    }

    return "Data barang berhasil diubah.";
}

function hapusBarang(daftarBarang, id) {
    const indexBarang = daftarBarang.findIndex(function (barang) {
        return barang.id.toLowerCase() === id.toLowerCase();
    });

    if (indexBarang === -1) {
        return "Barang dengan ID tersebut tidak ditemukan.";
    }

    daftarBarang.splice(indexBarang, 1);
    return "Barang berhasil dihapus.";
}

function filterKategori(daftarBarang, kategori) {
    return daftarBarang.filter(function (barang) {
        return barang.category.toLowerCase() === kategori.toLowerCase();
    });
}

function filterKondisi(daftarBarang, kondisi) {
    return daftarBarang.filter((barang) => {
        return barang.condition.toLowerCase() === kondisi.toLowerCase();
    });
}

function tampilkanNamaBarang(daftarBarang) {
    // map() membuat array baru yang hanya berisi nama barang.
    const namaBarang = daftarBarang.map((barang) => {
        return barang.name;
    });

    console.log("\n========== NAMA SEMUA BARANG ==========");
    if (namaBarang.length === 0) {
        console.log("Data barang masih kosong.");
    } else {
        namaBarang.forEach((nama, index) => {
            console.log(`${index + 1}. ${nama}`);
        });
    }
}

function hitungTotalStok(daftarBarang) {
    return daftarBarang.reduce((total, barang) => {
        return total + barang.stock;
    }, 0);
}

function hitungNilaiInventaris(daftarBarang) {
    return daftarBarang.reduce((total, barang) => {
        return total + (barang.price * barang.stock);
    }, 0);
}

function tampilkanStatistik(daftarBarang) {
    const jumlahBaik = daftarBarang.filter((barang) => barang.condition === "Baik").length;
    const jumlahRusak = daftarBarang.filter((barang) => barang.condition === "Rusak").length;

    console.log("\n========== STATISTIK INVENTARIS ==========");
    console.log(`Jumlah jenis barang : ${daftarBarang.length}`);
    console.log(`Barang kondisi baik : ${jumlahBaik}`);
    console.log(`Barang kondisi rusak: ${jumlahRusak}`);
    console.log(`Total seluruh stok  : ${hitungTotalStok(daftarBarang)}`);
    console.log(`Nilai inventaris    : Rp${hitungNilaiInventaris(daftarBarang).toLocaleString("id-ID")}`);
    console.log("==========================================");
}

module.exports = {
    tampilkanBarang,
    tambahBarang,
    cariBarang,
    ubahBarang,
    hapusBarang,
    filterKategori,
    filterKondisi,
    tampilkanNamaBarang,
    hitungTotalStok,
    hitungNilaiInventaris,
    tampilkanStatistik
};
