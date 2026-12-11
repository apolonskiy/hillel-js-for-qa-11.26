


const originalObject = { name: 'John', age: 30, address: {
    city: 'New York',
    country: 'USA',
    street: '5th Avenue'
} };
// SHALLOW COPY (поверхнева, не створює нові вкладені об'єкти)
const copiedObject = { ...originalObject };
// console.log(copiedObject); // { name: 'John', age: 30, address: { city: 'New York', country: 'USA', street: '5th Avenue' } }

copiedObject.address.city = 'Los Angeles';
console.log(originalObject); // { name: 'John', age: 30, address: { city: 'Los Angeles', country: 'USA', street: '5th Avenue' } }
console.log(copiedObject); // { name: 'John', age: 30, address: { city: 'Los Angeles', country: 'USA', street: '5th Avenue' } }

// DEEP COPY (глибока, створює нові вкладені об'єкти)
console.log(JSON.stringify(originalObject))
const deepCopiedObject = JSON.parse(JSON.stringify(originalObject));

const deepCopieStructuredClone = structuredClone(originalObject);