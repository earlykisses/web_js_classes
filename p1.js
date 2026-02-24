// function student1() {
//   return { name: "Piyush", marks: 40 };
// }

// function student2() {
//   return { name: "Anima", marks: 30 };
// }

// function student3() {
//   return { name: "Pranjal", marks: 50 };
// }
// const students = [student1(), student2(), student3()];

// // sort in ascending order
// students.sort((a, b) => a.marks - b.marks);

// const lowest = students[0];
// const highest = students[students.length - 1];

// console.log("Lowest Marks:");
// console.log(lowest.name + " - " + lowest.marks);

// console.log("Highest Marks:");
// console.log(highest.name + " - " + highest.marks);

function Student(name, marks) {
  this.name = name;
  this.marks = marks;
}
const s1 = new Student("Piyush", 40);
const s2 = new Student("Anima", 30);
const s3 = new Student("Pranjal", 50);
const students = [s1, s2, s3];

students.sort((a, b) => a.marks - b.marks);

const lowest = students[0];
const highest = students[students.length - 1];

console.log("Lowest Marks:");
console.log(lowest.name + " - " + lowest.marks);

console.log("Highest Marks:");
console.log(highest.name + " - " + highest.marks);
// sort by name (lexical order)
students.sort((a, b) => a.name.localeCompare(b.name));

console.log("Students in Lexical Order:");
students.forEach(student => {
  console.log(student.name + " - " + student.marks);
});