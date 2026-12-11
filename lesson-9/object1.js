

// const person = {
//   firstName: "John",
//   lastName: "Doe",
//   age: 30,
//   isStudent: false
// };


// function Person(name, age) {
//   this.name = name;
//   this.age = age;
// }
// // Person.prototype.__proto__ = Object.prototype;
// // person.__proto__ = Person.prototype;
// const john = new Person("John", 30);
// console.log(person);
// console.log(john);

    // const person = {
    //   data: {
    //     'firstName': "John",
    //     lastName: "Doe",
    //     address: {
    //         street: 'Kobylianska',
    //         building: 35
    //     },
    //     'home phone': '123-456-7890'
    //   },
    //   age: 30
    // };

    // console.log(person.data.address.street);
    // console.log(person['data']['home phone']);

    // person.data.address.street = 'Shevchenka';
    // person.data.address.city = 'Kyiv';
    // console.log(person.data.address.street);
    // console.log(person);

    // delete person.data.lastName;

    // console.log(person);


    // -- short properties

// const age = 25;
// const firstName = "John"

// const person = {
//     name: firstName, // const does not match key
//     age // const matches key, same as `age: age`
// };
// console.log(person.age); // 25
// console.log(person.name); // John


//--- computed properties 

// const prop = "this is some long string";
// const obj = {someKey: 'value'};
// const person = {
//   [prop]: 28, // 'this is some long string': 28
//   [obj]: 'some value'
// };
// console.log(person[prop]); // 28
// console.log(person[obj]); // some value

// console.log(person)

// -- periority of key assignment

// const dog = {
//     name: "Buddy",
//     age: 5,
//     breed: "Golden Retriever",
//     name: "Max"
// }

// console.log(dog)


// this and methods of objects

// const person = {
//     name: "John",
//     greet: function() {
//         console.log(`Hello, my name is ${this.name}`);
//     },
//     friends: [],
//     addFriend(friendName){
//         this.friends.push(friendName)
//     }
// };

// person.greet();

// person.addFriend("Alice");
// person.addFriend("Bob");
// console.log(person);