const students = [
  {
    name: "Haikal",
    score: 90
  },
  {
    name: "Riefa",
    score: 65
  },
  {
    name: "Amel",
    score: 85
  },
  {
    name: "Rangga",
    score: 55
  }
];

let lulus = 0;
let tidakLulus = 0;
let totalNilai = 0;

for (let i = 0; i < students.length; i++) {
  const student = students[i];
  let grade = "";

  if (student.score >= 90) {
    grade = "A";
  } else if (student.score >= 80) {
    grade = "B";
  } else if (student.score >= 70) {
    grade = "C";
  } else {
    grade = "D";
  }

  console.log("Nama : " + student.name);
  console.log("Nilai : " + student.score);
  console.log("Grade : " + grade);
  console.log("");

  if (student.score >= 70) {
    lulus++;
  } else {
    tidakLulus++;
  }

  totalNilai += student.score;
}

// let rataRata = totalNilai / students.length;

console.log("==================");
console.log("Jumlah Siswa : " + students.length);
console.log("Lulus : " + lulus);
console.log("Tidak Lulus : " + tidakLulus);
