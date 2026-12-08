// import {add, firstNum, secondNum} from './exporFile.mjs';
// import * as exported from './exporFile.mjs';
import defaultValue, {add, firstNum, secondNum as secondNumber} from './exporFile.js';
import chalk from 'chalk'

console.log(chalk.red(defaultValue));

console.log(firstNum);
console.log(add(firstNum, secondNumber));
