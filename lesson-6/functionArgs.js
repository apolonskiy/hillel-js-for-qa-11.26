

// параметри
function greet(name = 'Guest', lastName = 'Any') {
	console.log(`Hello, ${name} ${lastName}!`);
}

// аргумент 
// greet('Anna'); // виведе Hello, Anna Any!
greet('Anna', 'Smith', 'Extra'); // виведе Hello, Anna Smith!
// greet(); // виведе Hello, Guest Polonskyi!



// const myStr = 'Hello, world!';
// console.log(myStr[1]);

// const arr = ['q', 'w', 'e', 'r', 't', 'y']
// console.log(arr[5]);

// Rest argument
// const sumAll = (initialNumber, ...numbers) => {
//     // [1, 2, 3, 4, 5]
//     console.log(numbers)
//     let sum = initialNumber;
//     for(let i = 0; i < numbers.length; i++) {
//         sum += numbers[i];
//     }
//     return sum;
// }
//                   1 запишемо окремо в initialNumber, всі інші числа потраплять у numbers
// console.log(sumAll(1, 2, 3, 4, 5)); // виведе 14

// function sum(...numbers) {
//     console.log(numbers)
// 	let sum = 0;  

//     for(let i = 0; i < numbers.length; i++) {
//             sum += numbers[i];
//         }

// 	return sum;
// }

// console.log(sum(1, 2, 3, 40)); // 6

function getName(firstName, ...lastNameParts) {
    let lastName = ''
    for(let i = 0; i < lastNameParts.length; i++) {
        lastName += lastNameParts[i] + ' ';
    }
    return `firstName: ${firstName}, lastName: ${lastName}`;
}

console.log(getName('Hector', 'Fuentes', 'Hernandez', 'Bravo'));



// arguments object contains all arguments passed to the function
function sum() {
	let total = 0;

    console.log(arguments); // виведе всі передані аргументи
	for (let i = 0; i < arguments.length; i++) {
		total += arguments[i];
	}

	return total;
}

console.log(sum(2, 4, 6, 8)); // виведе 20