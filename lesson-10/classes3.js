

class MathHelper {
  static descriptor = "This is a math helper class";
  static square(number) {
    return number * number;
  }
}

const mathHelper = new MathHelper();
console.log(mathHelper);
// mathHelper.square(5);
console.log(MathHelper.square(5)); // 25
console.log(MathHelper.square(10)); // 100
console.log(MathHelper.descriptor); // This is a math helper class