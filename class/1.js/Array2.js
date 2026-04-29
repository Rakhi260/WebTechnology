let superheroes = ["Thor","IronMan"];
const s = ["Professor"];

// superheroes.push(s)
// console.log(superheroes);

// console.log(superheroes[2]);

// console.log(superheroes[1][0]);


console.log(superheroes.concat(s));

const anotherarr = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]; // nested arrray
const realanotherarr = anotherarr.flat(1);
console.log(realanotherarr);

console.log(Array.isArray("rakhi")); // used for data scripting it asks question to array
console.log(Array.from("rakhi")); // converts text to array
console.log(Array.from({name : "rakhi"}));  // it returns empty array doesnt convert it into key value pairs

let score1 = 100;
let score2 = 200;
let score3 = 300;
console.log(Array.of(score1,score2,score3)); // makes array of variables stored in different variables
