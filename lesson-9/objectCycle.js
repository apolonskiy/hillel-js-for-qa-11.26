

// const person = {
//   name: 'John',
//   age: 30,
//   city: 'New York',
// };

// for (const key in person) {
//   console.log(`${key}: ${person[key]}`);
// }

const animal = {
  legs: 4,
};
const dog = Object.create(animal);
dog.name = "Duke";
dog.friends = ["Max", "Bella"]

// console.log(dog);// {name: 'Duke'}
// console.log(dog.__proto__);// {legs: 4}
// console.log(dog.name);// 'Duke'
// console.log(dog.legs);// 4

// Повертає true для всіх властивостей
// console.log("name" in dog);// true
// console.log("legs" in dog);// true

// Повертає true тільки для власних властивостей
// console.log(dog.hasOwnProperty("name"));// true
// console.log(dog.hasOwnProperty("legs"));// false

// for (const key in dog) {
//   // Перевіряємо, чи властивість належить самому об'єкту dog
//   if (dog.hasOwnProperty(key)) {
//     console.log(`Key: ${key}, Value: ${dog[key]}`);
//   }
// }

// console.log(Object.getPrototypeOf(dog)); // {legs: 4}
// console.log(dog.friends.map(friend => friend.toUpperCase()));


// Object.keys


const person = {
  name: "John",
  age: 30,
  isStudent: false
};

const keys = Object.keys(person);
const values = Object.values(person);
console.log(values); // ["John", 30, false]
console.log(keys); // ["name", "age", "isStudent"]

for (const key of keys) {
  console.log(`Key: ${key}, Value: ${person[key]}`);
}

const entries = Object.entries(person);
console.log(entries); // [["name", "John"], ["age", 30], ["isStudent", false]]