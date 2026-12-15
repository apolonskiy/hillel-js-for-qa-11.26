


// function PersonOld (name, age) {
//     this.name = name;
//     this.age = age;
//   }

// const personOld = new PersonOld('Alice', 25);
// console.log(personOld)

// PersonOld.prototype.greet = function() {
//   console.log(`Hello, my name is ${this.name} and I'm ${this.age} years old.`);
// };

// console.log(personOld)
// personOld.greet();


// /**
//  * Class person is designed to represent a human being with a name, age, and species, and provide methods for greeting.
//  * @param {string} name - The name of the person.
//  * @param {number} [age=30] - The age of the person, defaults to 30 if not provided.
//  */
class Person {
  species = 'Homo sapiens';
  constructor(name, age = 30) {
    this.name = name;
    this.age = age;
  }


  greetInThis = function() {
    console.log(`Hello, my name is ${this.name} and I'm ${this.age} years old.`);
  }

  greet() {
    console.log(`Hello, my name is ${this.name} and I'm ${this.age} years old. I'm a ${this.species}`);
  }
}

const person = new Person('Alice');
console.log(person.__proto__)
console.log(Object.getOwnPropertyNames(person.__proto__))

// console.log(person instanceof Person)
// person.greet();
// person.greetInThis();

//----

// class Counter {
//   #count = 0; // Приватна властивість
//   _step = 1; // Приватна властивість для кроку інкременту

//   // Приватний метод
//   #increment() {
//     this.#count++;
//   }

//   _incrementStep() {
//     this._step++;
//   }

//   incrementCount() {
//     this.#increment();
//   }

//   getCount() {
//     return this.#count;
//   }
// }

// const counter = new Counter();
// console.log(counter.getCount()); // 0
// counter.incrementCount();
// console.log(counter.getCount()); // 1
// console.log(counter)

// counter.#count = 5; // Помилка! Приватна властивість не доступна ззовні
// counter.#increment(); // Помилка! Приватний метод не доступний ззовні