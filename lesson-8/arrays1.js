


console.log(typeof []);

const fruits = ['apple', 'banana', 'orange', ,'grape'];
console.log(fruits)
const numbers = Array(1, 2, 3, 4, 5);
console.log(numbers); // Виведе [1, 2, 3, 4, 5]

const fruitsObject = {
    0: 'apple',
    1: 'banana',
    2: 'orange',
    'any key': 'some value'
}

// console.log(fruits[0]); // Виведе "apple"
// console.log(fruits[1]); // Виведе "banana"
// console.log(fruits[2]); // Виведе "orange"


// console.log(fruitsObject[0]); // Виведе "apple"
// console.log(fruitsObject[1]); // Виведе "banana"
// console.log(fruitsObject[2]); // Виведе "orange"


const animals = ['cat', 'dog', 'elephant'];
animals[1] = 'monkey';

// console.log(animals); // Виведе ["cat", "monkey", "elephant"]
// console.log(animals.length); // Виведе 3
// console.log(animals[animals.length - 1]); // Виведе "elephant"


const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

console.log(matrix[0][0]); // 1
console.log(matrix[1][2]); // 6
console.log(matrix[2][1]); // 8

const students = [
  ['Alice', 25, 'CS'],
  ['Bob', 22, 'Math'],
  ['Carol', 28, 'Physics'],
];

console.log(students[0][0]); // 'Alice'
console.log(students[1][2]); // 'Math'
console.log(students[2][1]); // 28