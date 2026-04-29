// Data Type Conversions in JavaScript

// Data type conversion means changing a value from one data type to another, such as converting a string to a number
//  or a number to a string.

//1.String to Number : We can convert a string into a number using Number(), parseInt() or parseFloat()

let str = "25"

let num1 = Number(str)
let num2 = parseInt(str)

console.log(num1); //25
console.log(typeof num1); //number

//2. Number to String : We can convert a number into a string using String() or .toString().
let num = 100;

let str1 = String(num);
let str2 = num.toString();

console.log(str1);        // 100
console.log(typeof str1); // string

//3.Boolean Conversions : Values can be converted into boolean (true or false) using Boolean().
console.log(Boolean(1));      // true
console.log(Boolean(0));      // false
console.log(Boolean("Hello"));// true
console.log(Boolean(""));     // false
//Rules:
// 0, "", null, undefined, NaN → false
// Other values → true

//4.Other Possible Conversions
//String to Boolean
let strr = "Hello";
console.log(Boolean(strr)); // true

//Boolean to Number
console.log(Number(true));  // 1
console.log(Number(false)); // 0

//Number to Boolean
console.log(Boolean(10)); // true
console.log(Boolean(0));  // false