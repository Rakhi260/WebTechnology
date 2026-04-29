// Array Activity
let arr = [1, 2, 3, 4, 5];

// split (for strings)
let str2 = "a,b,c";
let arr2 = str2.split(",");

// splice
arr.splice(2, 1); // Removes 1 element at index 2

// slice
let sliced = arr.slice(1, 3); // [2, 4]

// toSpliced (ES2023+)
let newArr = arr.toSpliced(1, 2); // Removes 2 elements from index 1, returns new array
