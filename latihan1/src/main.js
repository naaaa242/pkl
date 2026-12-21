// Program utama Mini Asset Management
// Jalankan dengan perintah: node src/main.js

const readline = require("readline");
const daftarBarang = require("./data");

const {
    tampilkanBarang,
    tambahBarang,
    cariBarang,
    ubahBarang,
    hapusBarang,
    filterKategori,
    filterKondisi,
    tampilkanNamaBarang,
    tampilkanStatistik
} = require("./assets");

const input = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function tanya(pertanyaan) {
    return new Promise((resolve) => {
        input.question(pertanyaan, (jawaban) => {
            resolve(jawaban.trim());
        });
    });
}

async function menuTambahBarang() {
    console.log("\n========== TAMBAH BARANG ==========");

    const id = (await tanya("Masukkan ID barang : ")).toUpperCase();
    const name = await tanya("Nama barang        : ");
    const category = await tanya("Kategori           : ");
    const price = Number(await tanya("Harga barang       : "));
    const stock = Number(await tanya("Jumlah stok        : "));
    const kondisiInput = await tanya("Kondisi (Baik/Rusak): ");
    const location = await tanya("Lokasi barang      : ");

    const barangBaru = {
        id,
        name,
        category,
        price,
        stock,
        condition: kondisiInput.charAt(0).toUpperCase() + kondisiInput.slice(1).toLowerCase(),
        location
    };

    console.log(tambahBarang(daftarBarang, barangBaru));
}

async function menuCariBarang() {
    const id = (await tanya("\nMasukkan ID barang yang dicari: ")).toUpperCase();
    const barang = cariBarang(daftarBarang, id);

    if (barang) {
        console.log("\n========== BARANG DITEMUKAN ==========");
        console.log(barang);
    } else {
        console.log("Barang tidak ditemukan.");
    }
}

async function menuUbahBarang() {
    const id = (await tanya("\nMasukkan ID barang yang ingin diubah: ")).toUpperCase();
    const barang = cariBarang(daftarBarang, id);

    if (!barang) {
        console.log("Barang tidak ditemukan.");
        return;
    }

    console.log("Kosongkan jawaban jika data tidak ingin diubah.");
    const name = await tanya(`Nama (${barang.name}): `);
    const category = await tanya(`Kategori (${barang.category}): `);
    const priceText = await tanya(`Harga (${barang.price}): `);
    const stockText = await tanya(`Stok (${barang.stock}): `);
    const conditionText = await tanya(`Kondisi (${barang.condition}): `);
    const location = await tanya(`Lokasi (${barang.location}): `);

    const dataBaru = {};

    if (name !== "") dataBaru.name = name;
    if (category !== "") dataBaru.category = category;
    if (priceText !== "") dataBaru.price = Number(priceText);
    if (stockText !== "") dataBaru.stock = Number(stockText);

    if (conditionText !== "") {
        dataBaru.condition = conditionText.charAt(0).toUpperCase() +
            conditionText.slice(1).toLowerCase();
    }

    if (location !== "") dataBaru.location = location;

    console.log(ubahBarang(daftarBarang, id, dataBaru));
}

async function menuHapusBarang() {
    const id = (await tanya("\nMasukkan ID barang yang ingin dihapus: ")).toUpperCase();
    console.log(hapusBarang(daftarBarang, id));
}

async function menuFilterKategori() {
    const kategori = await tanya("\nMasukkan kategori barang: ");
    const hasilFilter = filterKategori(daftarBarang, kategori);
    tampilkanBarang(hasilFilter);
}

async function menuFilterKondisi() {
    const kondisi = await tanya("\nMasukkan kondisi (Baik/Rusak): ");
    const hasilFilter = filterKondisi(daftarBarang, kondisi);
    tampilkanBarang(hasilFilter);
}

async function jalankanProgram() {
    let pilihan = "";

    while (pilihan !== "0") {
        console.log("\n======================================");
        console.log("       MINI ASSET MANAGEMENT");
        console.log("======================================");
        console.log("1. Tampilkan seluruh inventaris");
        console.log("2. Tambah barang");
        console.log("3. Cari barang berdasarkan ID");
        console.log("4. Ubah informasi barang");
        console.log("5. Hapus barang");
        console.log("6. Filter berdasarkan kategori");
        console.log("7. Filter berdasarkan kondisi");
        console.log("8. Tampilkan statistik inventaris");
        console.log("9. Tampilkan nama semua barang");
        console.log("0. Keluar");
        console.log("--------------------------------------");

        pilihan = await tanya("Pilih menu: ");

        switch (pilihan) {
            case "1":
                tampilkanBarang(daftarBarang);
                break;
            case "2":
                await menuTambahBarang();
                break;
            case "3":
                await menuCariBarang();
                break;
            case "4":
                await menuUbahBarang();
                break;
            case "5":
                await menuHapusBarang();
                break;
            case "6":
                await menuFilterKategori();
                break;
            case "7":
                await menuFilterKondisi();
                break;
            case "8":
                tampilkanStatistik(daftarBarang);
                break;
            case "9":
                tampilkanNamaBarang(daftarBarang);
                break;
            case "0":
                console.log("\nProgram Mini Asset Management selesai. Terima kasih!");
                break;
            default:
                console.log("Pilihan tidak valid. Silakan pilih menu yang tersedia.");
        }
    }

    input.close();
}

jalankanProgram();
