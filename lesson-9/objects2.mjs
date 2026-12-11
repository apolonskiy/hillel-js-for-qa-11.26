

// import { generateObj } from './objects-export.mjs'

// // console.log(generateObj(true)?.address?.city)
// const incompleteoObj = generateObj(false)
// console.log(incompleteoObj?.address?.city)

// console.log(incompleteoObj && incompleteoObj.address && incompleteoObj.address.city)

// const res = incompleteoObj.generateConsole?.()
// console.log(res)

// const property = 'age';

// const person = {
// 	name: 'Alice',
// 	[property]: 30,
//     'some string': 'value'
// };


// // Без оператора опціонального доступу
// const value = person && person[property];

// // З оператором опціонального доступу
// const valueOptional = person?.[property];
// const someStr = person?.['some string'];


console.log('process.env.SOME_VAR', process.env.SOME_VAR)
const someValue = process.env.SOME_VAR || 'Default Value';
const someNoneNullishValue = process.env.SOME_VAR ?? 'Default Value';
console.log(someValue)
console.log(someNoneNullishValue)