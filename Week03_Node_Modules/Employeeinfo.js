// Exercises 1 and 2: a normal function and an arrow function
function EmployeeInfo(name, Salary) {
  console.log("Welcome " + name + " Your monthly Salary is " + Salary);
}

const EmpSkills = (skills, Name, LabGrp) => {
  console.log("Student ID " + Name + " Expert in " + skills);
  console.log("Lab Group Name", LabGrp);
};

module.exports = { EmployeeInfo, EmpSkills };
