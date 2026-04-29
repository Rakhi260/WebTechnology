let myArr = [0,1,2,3,4];
console.log(myArr);

let myArr1 = [0,1,2,3,"rakhi"];
console.log(myArr1);

const myArr2 = new Array(0,1,2,3);
console.log(myArr2[1]);

//control methods
myArr2.push(4); // appends value in array
console.log(myArr2);

myArr2.pop(3); // pops value from array
console.log(myArr2);

myArr2.unshift(9,4); // shifts all elements and adds element at beginning
console.log(myArr2);

myArr2.shift(); // removes first value
console.log(myArr2);

const value1 = myArr2.includes(); //checks if number exists in array
console.log(value1);

const value = myArr2.indexOf(3);
console.log(value);

console.log("Type of array is:",typeof(myArr2));

const newarr = myArr2.join();
console.log(newarr);
















































