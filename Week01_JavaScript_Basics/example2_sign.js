// Lab example 2: is a number positive, negative or zero?
const prompt = require('prompt-sync')();

const name = prompt('Enter your name: ');
// Backticks are needed here. With "double quotes" ${name} is printed literally.
console.log(`Hello, ${name}`);

const number = parseInt(prompt('Enter a number: '));

if (number > 0) {
  console.log('The number is positive');
} else if (number === 0) {
  console.log('The number is zero');
} else if (number < 0) {
  console.log('The number is negative');
} else {
  console.log('That is not a number');
}
