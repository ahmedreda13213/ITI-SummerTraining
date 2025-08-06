
// export class Shape {
//   constructor() {}

//   getArea() {
//     throw new Error("getArea() must be implemented");
//   }
//   getPerimeter() {
//     throw new Error("getPerimeter() must be implemented");
//   }
//   toString() {
//     return `Area: ${this.getArea()}, Perimeter: ${this.getPerimeter()}`;
//   }
// }

// export class Rectangle extends Shape {
//   static count = 0;

//   constructor(width, height) {
//     super();
//     this.width = width;
//     this.height = height;
//     Rectangle.count++;
//   }

//   getArea() {
//     return this.width * this.height;
//   }

//   getPerimeter() {
//     return 2 * (this.width + this.height);
//   }

//   static getCount() {
//     return Rectangle.count;
//   }

//   toString() {
//     return `Rectangle => Width: ${this.width}, Height: ${this.height}, ` + super.toString();
//   }
// }

//  export class Square extends Rectangle {
//   constructor(side) {
//     super(side, side);
//   }

//   toString() {
//     return `Square => Side: ${this.width}, ` + super.toString();
//   }
// }

// export class Circle extends Shape {
//   constructor(radius) {
//     super();
//     this.radius = radius;
//   }

//   getArea() {
//     return Math.PI * this.radius * this.radius;
//   }

//   getPerimeter() {
//     return 2 * Math.PI * this.radius;
//   }

//   toString() {
//     return `Circle => Radius: ${this.radius}, ` + super.toString();
//   }
// }

// export class Shape {
//   constructor(width,height) {
//     this.width = width
//     this.height = height

//   }
//   getArea() {
//     throw new Error("getArea() must be implemented");
//   }
//   getPerimeter() {
//     throw new Error("getPerimeter() must be implemented");
//   }
//   toString() {
//     throw new Error("toString() must be overridden");
//   }
// }

// export class Rectangle extends Shape {
//   static count = 0;

//   constructor(width, height) {
//     super(width, height);
//     // this.width = width;
//     // this.height = height;
//     Rectangle.count++;
//   }

//   static getCount() {
//     return Rectangle.count;
//   }
//   toString() {
//     const area = this.width * this.height;
//     const perimeter = 2 * (this.width + this.height);
//     return `Rectangle => Width: ${this.width}, Height: ${this.height}, Area: ${area}, Perimeter: ${perimeter}`;
//   }
// }

// export class Square extends Rectangle {
//   constructor(side) {
//     super(side, side);
//   }
//   toString() {
//     const area = this.width * this.height;
//     const perimeter = 4 * this.width;
//     return `Square => Side: ${this.width}, Area: ${area}, Perimeter: ${perimeter}`;
//   }
// }

// export class Circle extends Shape {
//   constructor(radius) {
//     super();
//     this.radius = radius;
//   }
//   toString() {
//     const area = Math.PI * this.radius * this.radius;
//     const perimeter = 2 * Math.PI * this.radius;
//     return `Circle => Radius: ${this.radius}, Area: ${area.toFixed(2)}, Perimeter: ${perimeter.toFixed(2)}`;
//   }
// }

// 
//

export class Shape {
  constructor(width, height) {
    if (this.constructor === Shape) {
      throw new Error("Cannot instantiate abstract class Shape directly");
    }
    this.width = width;
    this.height = height;
  }

  get area() {
    return this.width * this.height;
  }

  get perimeter() {
    return 2 * (this.width + this.height);
  }

  toString() {
    return `Shape => Width: ${this.width}, Height: ${this.height}, Area: ${this.area}, Perimeter: ${this.perimeter}`;
  }
}


export class Rectangle extends Shape {
   static count = 0;
  constructor(width, height) {
    super(width, height);
    Rectangle.count++;
  }
  static getCount() {
    return Rectangle.count;
  }
  toString() {
    return `Rectangle => Width: ${this.width}, Height: ${this.height}, Area: ${this.area}, Perimeter: ${this.perimeter}`;
  }
}


export class Square extends Rectangle {
  constructor(side) {
    super(side, side);
  }
}


export class Circle extends Shape {
  constructor(radius) {
    super(); 
    this.radius = radius;
  }

  get area() {
    return Math.PI * this.radius ** 2;
  }

  get perimeter() {
    return 2 * Math.PI * this.radius;
  }


}


