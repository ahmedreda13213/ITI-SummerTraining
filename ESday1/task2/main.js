function minmax(...values) {
  let min = Math.min(...values);
  let max = Math.max(...values);
  return [min, max];
}

let [minval, maxval] = minmax(8, 2, 17, 4, 9, -5, 13);

console.log(minval);
console.log(maxval);
