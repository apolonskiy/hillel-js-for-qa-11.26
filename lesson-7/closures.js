

import { fetchData } from './callbackFn'

// function outer() {
//     let outerVar = 10;

//     function inner() {
//         console.log(outerVar);
//     }

//     return inner;
// }

// let closureFn = outer();
// closureFn(); // Виведе 10

const counterGenerator = () =>{
    let counter = 0;

    return () => counter++;
}

const counter = counterGenerator();
console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());



fetchData('12w', function(data) {
  console.log(data);
});