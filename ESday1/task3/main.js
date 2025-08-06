let fruits = ["apple", "strawberry", "banana", "orange", "mango"];

let AreStrings = fruits.every(fruit => typeof fruit === "string");
console.log(AreStrings);

let startwithA = fruits.some(fruit => fruit[0] === 'a');
console.log(startwithA);

let filter = fruits.filter(fruit => fruit[0] === 'b' || fruit[0] === 's');
console.log(filter);

let ilikefruite = fruits.map(fruit => `I like ${fruit}`);
console.log(ilikefruite);

ilikefruite.forEach(item => console.log(item));
