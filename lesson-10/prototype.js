

Number.prototype.newMethod = function() {
  return 'This is a new method on Number prototype';
};

const num = 1;

console.log(num.__proto__ === Number.prototype);
console.log(num.newMethod());


const user = {
  toString() {
    return '[object User]';
  }
};

console.log(user.toString());