

console.log('global this',this)

let person = {
  name: 'Alice',
  greet: function() {
    console.log(this)
    console.log(`Hello, ${this.name}!`);
  }
};
// let person2 = person;

// let str1 = 'qqq';
// let srt2 = str1;
// str2 = 'www';
// console.log(str1, str2)

// person.greet();


// Function constructor
function Person(name) {
  this.name = name;
  this.greet = function() {
    console.log(`Hello, ${this.name}!`);
  };
}

const alice = new Person('Alice');
// alice.greet(); // Виведе "Hello, Alice!"


///



function greet() {
  console.log(`Hello, ${this.name}!`);
}

const person1 = { name: 'Andrii' };
// greet.call(person1); // Виведе: Hello, Alice!\



// This arrow function in setTimeout
const person2 = {
  firstName: 'John',
  lastName: 'Doe',
  fullName() {
    return `${this.firstName} ${this.lastName}`;
  },

// Стрілочна функція не має власного this — вона використовує той самий this, що і функція, у якій її створено.
// У цьому прикладі стрілка всередині setTimeout бере this із функції printName(), 
// а та викликається як метод об'єкта person.
  printName: function() {
    setTimeout(() => {
      console.log(this);
    }, 2000);
  }
};

person2.printName(); // Виведе "John Doe" після затримки 1 секунда