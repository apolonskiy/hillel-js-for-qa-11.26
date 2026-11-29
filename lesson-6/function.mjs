


let someValue = 0;
const someConstant = 10;

function calculateSum(param1, param2, param3) {
    // let someValue = 99;
    // const someConstant = 100;
    // console.log('fnBody',someValue, someConstant)
    // someValue = 50;
    if (typeof param1 !== "number" || typeof param2 !== "number" || typeof param3 !== "number") {
        throw new Error("Всі параметри повинні бути числами");
    }
    return param1 + param2 + param3;
}

const sum = calculateSum(1, 2, 3);
// if(typeof(sum) !== "number") {
//     throw new Error("Сумма не є числом");
// }
// console.log("Сумма:", sum);
// console.log("sum 2", calculateSum(3, 2, 3))
// console.log(someValue, someConstant)


// DECLARATION (call before definition available only here)

// console.log(sum1(2, 3))

export function sum1(arg1, arg2) {
    if (typeof arg1 !== "number" || typeof arg2 !== "number") {
        throw new Error("Всі параметри повинні бути числами");
    }
    return arg1 + arg2;
}

// EXPRESSION

export const sum2 = function(arg1, arg2) {
    if (typeof arg1 !== "number" || typeof arg2 !== "number") {
        throw new Error("Всі параметри повинні бути числами");
    }
    return arg1 + arg2;
}
// console.log(sum2(2, 3))

// ARROW FUNCTION

export const sum3 = (arg1, arg2) => {
    if (typeof arg1 !== "number" || typeof arg2 !== "number") {
        throw new Error("Всі параметри повинні бути числами");
    }
    return arg1 + arg2;
}
// console.log(sum3(2, 3))

export const multiply = (arg1, arg2) => arg1 < 0 || arg2 < 0 ? 0 : arg1 * arg2;
console.log('multiply in export file:', multiply(2, 3))




// function showMessage() {
//   const message = "Hello"; // локальна змінна
//   console.log( message );
// }

// showMessage(); // Hello

// console.log( message ); // <-- Помилка! Змінна недоступна поза функцією