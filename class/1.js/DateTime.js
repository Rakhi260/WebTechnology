// let myDate = new Date();

// console.log(myDate.getFullYear()); // return current year
// console.log(myDate.toISOString()); // return indian standard time
// console.log(myDate.toDateString()); // return current date
// console.log(myDate.toLocaleDateString()); // returns date in / form
// console.log(myDate.getMonth());
// console.log(myDate.getDate());
// console.log(myDate.getTime());

let myCreatedDay = new Date(2026,1,21);

console.log(myCreatedDay);
console.log(myCreatedDay.toString());

let myCreatedDate = new Date(1-21-2026);
console.log(myCreatedDay.toLocaleString());

let myTimeStamp = Date.now();
let newDate = new Date;
console.log(Date.now()/100); // converting to second
console.log(myCreatedDate.getTime()); // gives 
console.log(Math.floor(Date.now)/1000); // 
console.log(newDate.getDate()); // gives current date
console.log(newDate.getDay()); // gives current day of week
console.log(newDate.getMonth() + 1); //gives month from 0
console.log(newDate.getFullYear())
console.log(newDate.getUTCDate());
console.log(newDate.toLocaleString('default',{weekday : "long"}))