const products = [
  {
    name: "Kopi",
    price: 3500,
    stock: 10
  },
  {
    name: "Gula",
    price: 18000,
    stock: 0
  },
  {
    name: "Teh",
    price: 12000,
    stock: 5
  }
];

for (let i = 0; i < products.length; i++) {
  console.log(products[i].name);
  console.log("Harga : " + products[i].price);

  if (products[i].stock > 0) {
    console.log("Status : Tersedia");
  } else {
    console.log("Status : Habis");
  }

  console.log("------------------");
}