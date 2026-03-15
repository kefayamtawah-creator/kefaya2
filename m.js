class Student {

 constructor(name, age, grade){
  this.name = name;
  this.age = age;
  this.grade = grade;
 }

}

const students = [
 new Student("Ahmad",21,85),
 new Student("Sara",20,95),
 new Student("Ali",22,60),
 new Student("Lina",19,75),
 new Student("Omar",23,50)
];

// find
console.log(students.find(student => student.name == "Ali"));

// filter
let Student1 = students.filter(student => student.grade > 70);
console.log(Student1);

// sort
let Students2 = students.sort((a,b) => a.grade - b.grade);
console.log(Students2);

// reduce
let avg = students.reduce((total, student) => {
 return total + student.grade;
},0) / students.length;

console.log(avg);

// higher order function
function processStudents(callbackfun){
 students.forEach(callbackfun);
}
