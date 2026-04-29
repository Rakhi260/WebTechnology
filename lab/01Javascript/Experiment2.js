// //activity01 : write a code for array,object,function declaration
// //array declaration
  console.log("---Activity 01---");
let numbers = [10,20,30,40,50];
console.log("Array Declaration");
console.log(numbers);
//object declaration
console.log("object Declaration");
let student = {
    name : "Rakhi",
    age : 21,
    course : "AIML",
};
console.log(student.name);
console.log(student.age);
console.log(student.course);

//function declaration
console.log("function Declaration");
function add(a,b){
   return a + b;
}
let result = add(5,9);
console.log("Result of addition is: "+result+"\n");

//activity02 : write a code for reverse number
console.log("---Activity 02---");
let number1 = 123;
let reverse1 = 0;
console.log("Given number is: "+number1+"\n");
while(number1 > 0)
{
   let rem = number1%10;
   reverse1 = reverse1 * 10 + rem;
   number1 = Math.floor(number1/10);
}
console.log("Reverse number is: "+reverse1);

//activity03 : check palindrome Number
console.log("---Activity 03---");
let number = 1221;
let original = number;
let reverse = 0;
console.log("Given number is: "+number);
while(number > 0)
{
   let rem = number%10;
   reverse = reverse * 10 + rem;
   number = Math.floor(number/10);
}
if(original == reverse)
    console.log(original+" is a palindrome\n");
else
    console.log(original+" is not a palindrome");


//activity04 : code for fibonacci series
console.log("---Activity 04---");
let arr = [0,1,1,2,3,5];
let isFibonacci = true;
console.log(arr);
for (let i = 2; i < arr.length; i++) {
    if (arr[i] !== arr[i - 1] + arr[i - 2]) {
        isFibonacci = false;
        break;
    }
}

if (isFibonacci) {
    console.log("Given series is a Fibonacci series\n");
} else {
    console.log("Given series is NOT a Fibonacci series");
}

//activity05 : find largest element in array
console.log("---Activity 05---");
let element_array = [8,6,9,4,2];
let largest = element_array[0];
console.log("Given array is :",element_array);
for(let i=0;i<element_array.length;i++)
{
   if(element_array[i] > largest)
   {
     largest = element_array[i];
   }
}
console.log("Largest number is " + largest+"\n");

//activity06 : duplicate
console.log("---Activity 06---")
let arr1 = [2,3,2,4,8,3];
let duplicates =[];
console.log("Array elements:",arr1);
for (let i = 0; i < arr1.length; i++) {
    for (let j = i + 1; j < arr1.length; j++) {
        if (arr1[i] === arr1[j] && !duplicates.includes(arr1[i])) {
            duplicates.push(arr1[i]);
        }
    }
}
console.log("Duplicate elements:", duplicates+"\n");

//activity07 : missing number in array
console.log("---Activity 07---")
let arr2 = [1, 2, 4, 5]; // missing 3
let n = 5;
console.log("Given list is: ",arr2);
let expectedSum = n * (n + 1) / 2;
let actualSum = 0;

for (let i = 0; i < arr2.length; i++) {
    actualSum += arr2[i];
}

let missingNumber = expectedSum - actualSum;
console.log("Missing number:", missingNumber+"\n");

//activity08 : reverse string
console.log("---Activity 08---");
let str2 = "hello";
let reversed2 = "";

for (let i = str2.length - 1; i >= 0; i--) {
    reversed2 += str2[i];
}
console.log("Original string:", str2);
console.log("Reversed String:", reversed2+"\n");

//activity09 : count vowels ins TimeRanges
console.log("---Activity 09---")
let str1 = "TimeRanges";
let count = 0;
console.log("string is:", str1)
for (let i = 0; i < str1.length; i++) {
    let ch = str1[i].toLowerCase();
    if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
        count++;
    }
}

console.log("Number of vowels:", count+"\n");

//activity10 : check palindrome in string
console.log("---Activity 10---");
let str = "madam";
let reversed = "";

for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
}
console.log("Original string:", str);
console.log("Reversed string", reversed);
if (str === reversed) {
    console.log("Palindrome String\n");
} else {
    console.log("Not a Palindrome String");
}

//activity11 : check prime number
console.log("---Activity 11---");
let num3 = 4;
if(num3 % 2 == 0 || num3 % 3 ==0)
   console.log("Given number is not a prime number\n");
else    
    console.log("Given number is prime number\n");

//activity12 : check factorial number
console.log("---Activity 12---");
let num = 5;
let fact = 1;

for (let i = 1; i <= num; i++) {
    fact *= i;
}

console.log("Factorial:", fact+"\n");

//activity13 : write a function to find even or odd
console.log("---Activity 13---");
function even_odd(num)
{
    if(num%2 == 0)
        console.log("Number is even\n");
    else
        console.log("Number is odd\n");       
}

even_odd(5);

//activity14 : write a function to write sum of array
console.log("---Activity 14---");
let arr5 = [1,2,3,4,5];
let sum = 0;
console.log("Given array is: "+arr5);
for(let i=0;i<arr5.length;i++)
{
   sum+=arr5[i];
}
console.log("Sum of array is: "+sum+"\n");