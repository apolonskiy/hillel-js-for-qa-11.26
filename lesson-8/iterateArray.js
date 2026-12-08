



// const numbers = [1, 2, 3, 4, 5];
// for (let i = 0; i < numbers.length; i++) {
//     console.log(numbers[i]); // Виведе всі числа з масиву
// }

// console.log('\n')
// for (const number of numbers) {
//     if (number % 2 === 0) {
//         continue;
//     }
//     console.log(number); // Виведе всі непарні числа з масиву
// }


/// assignment by value vs link

let str1 = 'Andrii';
let str2 = str1;
str1 = 'Another';
console.log(str1); // 'Andrii'
console.log(str2); // 'Another'


// --- link

const arr1 = [1, 2, 3];
const arr2 = arr1;
arr1[0] = 99;
arr2[1] = 88;
console.log(arr1); // [99, 88, 3]
console.log(arr2); // [99, 88, 3]

console.log(arr1 === arr2)
console.log([] == []); // false
console.log({} == {}); // false