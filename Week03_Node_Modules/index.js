// Exercises 1 to 3
const { EmployeeInfo, EmpSkills } = require('./Employeeinfo');
const student = require('./StudentInfo');
const Person = require('./Person');

console.log("This is my first program");
console.log("Programme run on: " + new Date().toLocaleString('en-GB'));

// Exercise 1: function
EmployeeInfo("John", 50000);

// Exercise 2: arrow function
EmpSkills("java", "3010706", "Not assigned");

// Exercise 3: local modules
console.log("Student Name: " + student.getName());
console.log(student.Location());
console.log(student.dob); // a variable, so no ()
console.log(student.Studentgrade());
console.log("grade is " + student.Studentgrade(55));

const person1 = new Person("Jim", 30, "myemail@gmail.com");
console.log("using Person Module", person1.getPersonInfo());
console.log("Programme ended");
