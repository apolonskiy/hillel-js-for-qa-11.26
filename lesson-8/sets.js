


const set = new Set(); // Порожній об'єкт Set
console.log(set);
const setFromArray = new Set([1, 2, 3, 3, 4, 4, 5]); // Створення з масиву
// console.log(setFromArray.clear());
console.log(setFromArray)

console.log([...setFromArray])


const arr1 = [1, 2, 3, 3, 4, 4, 5];
const arr2 = [3, 4, 4, 5, 6, 6, 7];

const arrSum = [...arr1, ...arr2]
console.log(arrSum)
const arrSumUnique = [...new Set(arrSum)];
console.log(arrSumUnique)