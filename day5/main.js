
//var result =


// function area() { //2.1
//     var radius = prompt("Enter the radius of the circle:");
//     var area = Math.PI * Math.pow(radius, 2);
//     alert('The area of the circle is: ' + area );
// }

// area();

// function square() {
//     var number = prompt("Enter a number to calculate its square root:");
//     var sqrt = Math.sqrt(number);
//     alert('The square root of  is: ' + sqrt);
// }

//square();

// function reverse() { // revarse
//     var arr = Array.from(arguments);
//     return arr.reverse();
// }
// console.log(reverse(1, 2, 3, 4, 5));



// var str = prompt("Enter a palindrom:");
// var sensitive = confirm("Do you want case sensitivity?");

// var real = sensitive ? str : str.toLowerCase();
// var secand = real.split("").reverse().join("");

// if (real === secand) {
//     alert(" it is a palindrome.");
// } else {
//     alert(" not a palindrome.");
// }



//find e
// var text = prompt("Enter a  name:");
// var number = 0;
// for (var i = 0; i <text.length ; i++) {
//     if (text[i] === 'e') {
//         number++;
//     }
// }
// alert("number of 'e' characters: " + number);


// function array() {
//     const arr = [];
//     for (var i = 0; i < 3; i++) {
//         var value = prompt('Enter value of 3 :' + i);
//         arr.push(value);
//     }
    
//      var sum = arr[0] + arr[1] + arr[2];
//      var mult = arr[0] * arr[1] * arr[2];
//      var div = arr[0] / arr[1] / arr[2];
    
//     document.write("Sum of the 3 values " + arr.join('+') + " = " + sum + "<br>");
//     document.write("Mult of the 3 values " + arr.join('*') + " = " + mult + "<br>");
//     document.write("Div of the 3 values " + arr.join('/') + " = " + div + "<br>");
// }

// array();



    // var sum = arr.reduce((a, b) => a + b);
    // var product = arr.reduce((a, b) => a * b);
    // var division = arr.reduce((a, b) => a / b);





//     function sort() {
//     var arr = [];
//     for (var i = 0; i < 5; i++) {
//         var value = prompt('Enter value  of 5:' + i);
//         arr.push(value);
//     }
//     var as = arr.sort((a, b) => a - b);
//     var des = arr.sort((a, b) => b - a);
//     document.write("You've entered the values of " + arr.join(', '));
//     document.write("Your values after being sorted des: " + des.join(', '));
//     document.write("Your values after being sorted as: " + as.join(', '));
// }
// sort();
