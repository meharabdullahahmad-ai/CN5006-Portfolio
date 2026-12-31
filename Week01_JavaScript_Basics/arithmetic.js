// Week 1 portfolio exercise: add, subtract, multiply and divide two or more numbers
const prompt = require('prompt-sync')();

const add = (numbers) => numbers.reduce((total, n) => total + n);
const subtract = (numbers) => numbers.reduce((total, n) => total - n);
const multiply = (numbers) => numbers.reduce((total, n) => total * n);
const divide = (numbers) =>
  numbers.slice(1).includes(0)
    ? 'cannot divide by zero'
    : numbers.reduce((total, n) => total / n);

const input = prompt('Enter two or more numbers separated by spaces: ');
const numbers = input.trim().split(/\s+/).map(Number);

if (numbers.length < 2 || numbers.some(Number.isNaN)) {
  console.log('Please enter at least two valid numbers.');
} else {
  console.log('Numbers entered:', numbers.join(', '));
  console.log('Addition:       ', add(numbers));
  console.log('Subtraction:    ', subtract(numbers));
  console.log('Multiplication: ', multiply(numbers));
  console.log('Division:       ', divide(numbers));
}
