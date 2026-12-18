const animalPrototype = {
    speak() {
        console.log(`${this.name} says ${this.sound}`);
    },
};
console.log(animalPrototype);

// Створення об'єкта, який успадковує прототип
const dog =                     { name: 'Dog', sound: 'Woof' };
console.log(dog);
dog.__proto__ = animalPrototype;

// Виклик методу від успадкованого прототипу
console.log(dog);
dog.speak(); // Dog says Woof
