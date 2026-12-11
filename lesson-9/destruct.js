const name = 'Andrii'

// const person = {
//   name: "John",
//   age: 30,
//   gender: "male",
//   address: {
//     street: "123 Main St",
//     city: "New York",
//     zip: "10001",
//     neighbours: {
//         greens: {
//             count: 5
//         },
//         browns: {
//             count: 3
//         }
//     }
//   }
// };

// const { name: personName, age, gender, address: {neighbours: {greens: {count: greensCount}, browns: {count: brownsCount}}} } = person;
// console.log(address);
// delete address.street;
// console.log(address);
// console.log(person)

// console.log(personName); // "John"
// console.log(age); // 30
// console.log(gender); // "male"


// console.log(greensCount);
// console.log(brownsCount);


// ---
// const person = {
//   name: "Ammie",
//   age: 30,
//   gender: "female"
// };

// const { name, age, gender = "male" } = person;

// console.log(name); // "Ammie"
// console.log(age); // 30
// console.log(gender); // "female"

// ---

// const people = [
//   { name: "John", age: 30 },
//   { name: "Jane", age: 25 }
// ];
//             // person = { name: "John", age: 30 }
// for (const { name: personName, age } of people) {
//   console.log(`${personName} is ${age} years old`);
// }

// ---

const person = {name: 'John', age: 30};

const someLargeFn = (name, age, gender = 'male', address = 'Sesame str.', pets = []) => {
    console.log(`Name: ${name}`);
    console.log(`Age: ${age}`);
    console.log(`Gender: ${gender}`);
    console.log(`Address: ${address}`);
    console.log(`Pets: ${pets.join(', ')}`);
}
someLargeFn(person.name, person.age, undefined, undefined, ['Buddy', 'Asila']);
console.log('\n\n')
                                        //personData
                                        // => (personData) => {}
const someLatgeFnWithDesctruct = ({name, age, gender = 'male', address = 'Sesame str.', pets = []}) => {
    console.log(`Name: ${name}`);
    console.log(`Age: ${age}`);
    console.log(`Gender: ${gender}`);
    console.log(`Address: ${address}`);
    console.log(`Pets: ${pets.join(', ')}`);
}
someLatgeFnWithDesctruct({pets: ['Buddy', 'Asila'], name: 'John', age: 30, gender: 'nonbinary'});
