function ambilInventaris() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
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
                }
            ]);
        }, 2000);
    });
}

function ambilNamaBarang() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Nama barang: Laptop");
        }, 1000);
    });
}

function ambilDataGagal() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(new Error("Gagal mengambil data inventaris"));
        }, 1000);
    });
}

function prosesThen() {
    console.log("=== Menggunakan .then() dan .catch() ===");

    return ambilInventaris()
        .then((data) => {
            console.log(data);
            return ambilNamaBarang();
        })
        .then((hasil) => {
            console.log(hasil);
            return ambilDataGagal();
        })
        .catch((error) => {
            console.log("Error:", error.message);
        });
}

async function prosesAsync() {
    console.log("=== Menggunakan async/await ===");

    try {
        const data = await ambilInventaris();
        console.log(data);

        const nama = await ambilNamaBarang();
        console.log(nama);

        await ambilDataGagal();
    } catch (error) {
        console.log("Error:", error.message);
    }
}

function tanpaMenunggu() {
    console.log("=== Tanpa await ===");

    const proses = ambilNamaBarang()
        .then((hasil) => console.log(hasil))
        .catch((error) => console.log(error.message));

    console.log("Proses berikutnya berjalan");
    return proses;
}

async function denganMenunggu() {
    console.log("=== Dengan await ===");

    try {
        const hasil = await ambilNamaBarang();
        console.log(hasil);
        console.log("Proses berikutnya berjalan");
    } catch (error) {
        console.log(error.message);
    }
}

async function main() {
    await prosesThen();
    await prosesAsync();
    await tanpaMenunggu();
    await denganMenunggu();
}

main();