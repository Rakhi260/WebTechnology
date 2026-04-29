const balance = new Number(100);
const newBalance = new Number(20000); 
console.log(balance);
// .tofixed gives
console.log(balance.toFixed(4)); // when you will use e-commerce and precision value are very big then to shortened it tofixed is used
console.log(balance.toString().length); // gives the length of the number
console.log(balance.toString());
console.log(newBalance.toLocaleString()); // gives comma in amount
console.log(newBalance.toLocaleString("en-IN")); // to convert to indian currency


//Math Operations:
console.log(Math);
console.log(Math.abs(-4)); // negative value converted to positive value and positive remains positive
console.log(Math.floor(4.6)); //gives upper value
console.log(Math.ceil(4.6)); // choose topvalue
console.log(Math.round(4.6)); // roundoff
console.log(Math.min(1,2,3,4,5)); // gives minimum value

// Activity - 01
//find Math.random