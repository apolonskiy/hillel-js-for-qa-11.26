

const originalArray = [1, 2, 3, 4, 5];
console.log(...originalArray)
const copiedArray = [...originalArray];
console.log(copiedArray === originalArray)

const students = [
  ['Alice', 25, 'CS'],
  ['Bob', 22, 'Math'],
  ['Carol', 28, 'Physics'],
];

const copiedStudents = [...students];
copiedStudents[0][0] = 'Alex';
// console.log(students); // 'Alex' will appear in the first student's name due to shallow copy
// console.log(copiedStudents); // 'Alex' will appear in the first student's name due to shallow copy

const deepCopyStudents = structuredClone(students);
deepCopyStudents[0][0] = 'Andrii';
console.log(students); // Original array remains unchanged
console.log(copiedStudents); // Original array remains unchanged
console.log(deepCopyStudents); // 'Alex' will appear in the first student's name in the deep copy