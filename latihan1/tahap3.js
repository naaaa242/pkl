const barang = [
    "Laptop",
    "Spidol",
    "meja",
    "Kursi",
    "Papan Tulis",
    "Papan Speaker",
    "buku",
    "Lemari",
    "Jam Dinding",
    "Proyektor"
];

console.log("===DAFTAR INVENTARIS BARANG===");

for (let i = 0;i<barang.length;i++){
    console.log (`${i + 1}. ${barang[i]}`);
}

console.log("-------------------------");
barang.push("Kipas Angin");

console.log("Setelah Menambahkan Barang:");
for (let i = 0 ;i<barang.length;i++){
    console.log (`${i + 1}. ${barang[i]}`);
}

console.log("-------------------------");

barang.pop();

barang.splice(2, 1);

console.log("Setelah Menghapus Barang:");

for(let i = 0;i<barang.length;i++){
    console.log (`${i + 1}. ${barang[i]}`);
}

console.log

const cariBarang = "Meja";
const hasil = barang.indexOf (cariBarang);

if (hasil!== -1){
    console.log (`Barang ${cariBarang} ditemukan pada index $ {hasil}`);
}else{
    console.log(`Barang ${cariBarang} tidak dietemukan`);
}

console.log("-------------------------");

console.log (`Jumlah Barang: ${barang.length}`);
console.log("-------------------------");