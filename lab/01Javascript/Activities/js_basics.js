// JavaScript Basics
// 1. Conversion operators
let numStr = "123";
let num = Number(numStr); // Converts string to number
let str = String(num);    // Converts number to string

// 2. Arithmetic operators
let a = 10, b = 5;
let sum = a + b;
let diff = a - b;
let prod = a * b;
let div = a / b;

// 3. String addition
let hello = "Hello, ";
let world = "World!";
let greeting = hello + world;

// 4. IMP note: JavaScript auto-converts string to number in arithmetic (except +)
let result = "5" * 2; // 10

// 5. Increment operator
let count = 0;
count++; // count is now 1

// 6. Comparison operators
let x = 5, y = "5";
let isEqual = (x == y);  // true (loose equality)
let isStrictEqual = (x === y); // false (strict equality)

// 7. Comparison of null and undefined
console.log(null == undefined);  // true
console.log(null === undefined); // false

// 8. Math.random() usage
let randomNum = Math.random(); // Random number between 0 and 1
