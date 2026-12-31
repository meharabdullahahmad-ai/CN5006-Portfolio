// Exercise 3: a local module that exports functions and a variable
const dateofBirth = "12/12/1980";
const getStudentName = () => "Abdullah Ahmad";
const getCampusName = () => "UEL Campus";

exports.getName = getStudentName;
exports.Location = getCampusName;
exports.dob = dateofBirth;

exports.Studentgrade = (marks) => {
  if (typeof marks !== 'number') return "no marks given";
  if (marks >= 70) return "A grade";
  if (marks >= 50) return "B grade";
  return "below B grade";
};
