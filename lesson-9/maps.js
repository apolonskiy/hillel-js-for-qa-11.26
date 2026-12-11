

const obj1 = { name: 'John', age: 30 };
const obj2 = {};
const obj3 = {};

const myMap = new Map();
myMap.set('key1', 'value1');
myMap.set(obj1, 'value2');
myMap.set(obj2, 'value3');
myMap.set(obj3, 'value4');

console.log(myMap.get(obj2));
console.log(myMap.get(obj3));
console.log(myMap.get(obj1));

myMap.delete(obj2);
console.log(myMap.get(obj2)); // undefined

myMap.forEach((value, key) => {
    console.log(key, value);
});

for (const [key, value] of myMap) {
    console.log(key, value);
}

// myMap.clear();
// console.log(myMap.get(obj1)); // undefined
// console.log(myMap.get(obj3)); // undefined