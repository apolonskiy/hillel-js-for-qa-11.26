

const isAdult = (age) => age >= 18;

const announceAge = age => {
    if(typeof age !== 'number' || age === NaN){
        throw new Error(
            'Incorrect Age type'
        )
    }
    console.log(`Person is ${age} years old.`);
}

const verifyIsAdult = (isAdultFn, announceFn, age) => {
    const isAdult = isAdultFn(age);
    announceFn(age);
    return `User is ${isAdult ? 'adult' : 'child'}.`
}

console.log(verifyIsAdult(isAdult, announceAge, 97))




/// Fetch

export function fetchData(url, callback) {
  fetch(url)
    .then((response) => {
        console.log(response)
        return response.json()
    })
    // .then(function showcaseCb(data) {
    //     console.log(data);
    // })
    .then(callback)
    .catch(error => console.log(error));
}


fetchData('https://jsonplaceholder.typicode.com/todos/1', function(data) {
  console.log(data);
});


/// ARRAY callbacks


const numbers = [1, 2, 3, 4, 5];

// const squaredNumbers = numbers.filter((num) => {
//   return num % 2 === 0
// });

const squaredNumbers = numbers.filter((num) => num % 2 === 0);

console.log(squaredNumbers)


const generateRandomName = (pattern) => {
    const names = ['Alice', 'Bob', 'Charlie', 'David', 'Eve'];
    const randomIndex = Math.floor(Math.random() * names.length);
    return `${pattern}_${names[randomIndex]}`;
}