const fs = require("fs").promises;
const path = require("path");

const filePath = path.join(__dirname, "../data/assets.json");

async function bacaAssets() {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
}

// Menyimpan array 
async function simpanAssets(assets) {
    await fs.writeFile(
        filePath,
        JSON.stringify(assets, null, 2),
        "utf-8"
    );
}

// Menampilkan seluruh data beserta nama tiap barang
function tampilkanRingkasan(assets, judul = "Daftar Inventaris:") {
    console.log(`\n=== ${judul} ===`);
    console.log(assets);

    console.log("\nNama setiap barang:");
    assets.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name}`);
    });
}

async function jalankanTahap2() {
    try {
        const assets = await bacaAssets();


        tampilkanRingkasan(assets, "Data Awal");

        // Tambahkan satu objek inventaris baru ke array
        const nextId =
            assets.length > 0
                ? Math.max(...assets.map((item) => item.id)) + 1
                : 1;

        const barangBaru = {
            id: nextId,
            name: "Kursi Kantor",
            category: "Furniture",
            price: 1200000,
            stock: 6,
            condition: "Baik"
        };

        assets.push(barangBaru);

        await simpanAssets(assets);
        console.log("\nData baru berhasil disimpan ke assets.json.");

        const assetsTerbaru = await bacaAssets();
        tampilkanRingkasan(assetsTerbaru, "Hasil Baca Ulang Setelah Disimpan");
    } catch (error) {
       
        console.error("\nTerjadi kesalahan pada operasi file:", error.message);
    }
}

jalankanTahap2();