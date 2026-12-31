// Week 3 portfolio activity
const prompt = require('prompt-sync')();

const fullName = prompt('Full name: ');
const studentId = prompt('Student ID: ');
const labGroup = prompt('Lab group: ');

const favouriteLanguage = () => 'JavaScript';

// Keep only the digits (so a leading U is ignored), take the last 4 and add them
const verificationNumber = (id) =>
  id.replace(/\D/g, '').slice(-4).split('').reduce((sum, d) => sum + Number(d), 0);

console.log('\nStudent Name: ' + fullName);
console.log('Student ID: ' + studentId);
console.log('Lab Group: ' + labGroup);
console.log('\nCurrent Date and Time:');
console.log(new Date().toLocaleString('en-GB').replace(',', ''));
console.log('\nFavourite Programming Language: ' + favouriteLanguage());
console.log('\nVerification Number: ' + verificationNumber(studentId));
