class Animal {
    #privateProp = 'some private property';
    _protectedProp = 'some protected property';
    constructor(name, sound) {
        this.name = name;
        this.sound = sound;
    }

    speak() {
        console.log(`${this.name} says ${this.sound}`);
    }

    getPrivateProp() {
        return this.#privateProp;
    }
}

class Dog extends Animal {
    constructor(name, isVaccinated) {
        super(name, 'Woof');
        this.isVaccinated = isVaccinated;
    }

    //   speak() {
    //     super.speak()
    //     console.log(`I always do Woof. My name is ${this.name}. ${this._protectedProp}`);
    //   }

    someOtherMethod() {
        console.log(`This is some other method for ${this.name}`);
    }
}

const buddy = new Dog('Buddy', true);
console.log(Object.getPrototypeOf(buddy) === Dog.prototype);
// console.log(Object.getOwnPropertyNames(buddy.__proto__.__proto__))
// console.log(buddy);
// buddy.speak(); // Buddy says Woof

// class AnimalObject {
//     constructor(name) {
//         this.name = name;
//     }
//   speak() {
//     console.log(`${this.name} makes a noise.`);
//   }
// }

// class DogObject extends AnimalObject {
//   constructor(name) {
//     super(name);
//   }
// }

// const d = new DogObject("Mitzie");
// console.log(Object.getPrototypeOf(d))
// console.log(Object.getPrototypeOf(d.__proto__));
// d.speak(); // Mitzie makes a noise.

let hamster = {
    stomach: [],

    eat(food) {
        this.stomach.push(food);
    },
};

let speedy = {
    __proto__: hamster,
};

// let lazy = {
//     __proto__: hamster,
// };

// Цей хом’ячок знайшов їжу
speedy.eat('apple');
// alert(speedy.stomach); // apple

// Але цей також має їжу, чому? Виправте це.
// alert(lazy.stomach); // apple
