

// const months = ['March', 'Jan', 'Feb', 'Dec'];
// months.sort();
// console.log(months); //  ["Dec", "Feb", "Jan", "March"]

// const fruits = ['banana', 'apple', 'orange', 'grape'];
// console.log(fruits.sort((a, b) => a.localeCompare(b))); // ['apple', 'banana', 'grape', 'orange']
// console.log(fruits.sort((a, b) => b.localeCompare(a))); // ['orange', 'grape', 'banana', 'apple']


// const data = [
//   { lastLoginAt: 1637299200, name: 'Alice' },
//   { lastLoginAt: 1638405600, name: 'Bob' },
//   { lastLoginAt: 1638387200, name: 'Charlie' }
// ];

// // Функція сортування
// function sortByDateUnix(field) {
// 	return (a, b) => {
// 		if (a[field] < b[field]) {
// 			return -1;
// 		}
// 		if (a[field] > b[field]) {
// 			return 1;
// 		}
// 		return 0;
// 	};
// }

// console.log(data.sort(sortByDateUnix('lastLoginAt')))

// console.log(data.sort((a, b) => b.lastLoginAt - a.lastLoginAt))


// const numbers = [1, 2, 3, 4, 5];
// numbers.reverse(); // [5, 4, 3, 2, 1]

// const numbers = [1, 2, 3, 4, 5];
// const sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue); // 15
// console.log(sum);

// const factorial = numbers.reduce((accumulator, currentValue) => accumulator * currentValue, 1);
// console.log(factorial);


// const numbers = [1, 2, 3, 4, 5];
// const hasEvenNumber = numbers.some((number) => number % 2 === 0); // true
// console.log(hasEvenNumber);

// const allEvenNumbers = numbers.every((number) => number % 2 === 0); // false
// console.log(allEvenNumbers);