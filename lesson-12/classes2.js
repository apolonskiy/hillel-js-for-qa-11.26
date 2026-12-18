class Circle {
    #diameter;
    constructor(radius) {
        this._radius = radius;
        this.#diameter = radius * 2;
    }

    get radius() {
        return this._radius;
    }

    set radius(value) {
        this._radius = value;
        this.#diameter = value * 2;
    }

    get diameter() {
        return this.#diameter;
    }

    get area() {
        return Math.PI * this._radius ** 2;
    }
}

const circle = new Circle(5);
console.log(circle.radius); // 5
console.log(circle.diameter); // 10
console.log(circle.area); // 78.53981633974483

circle.radius = 10;
console.log(circle.radius); // 10
console.log(circle.diameter); // 20
console.log(circle.area); // 314.1592653589793
