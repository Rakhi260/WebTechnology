// const { log } = require("console");
// const { start } = require("repl");

// console.log("start")
// //asynchronous programming
// //it takes time 
// //output:
// // start
// // end
// // Inisde set time out
// setTimeout(() => {
//     console.log("Inisde set time out");
// }, 2000);
// console.log("end")

//promises : a promise to give result later
//a promises is an object that represents future result of an a asynchronous operation
//real time example: 
//promise has 3 states
// 1.pending : 
// 2.resolve : success
// 3.reject :

//promises syntax:
let myPromise = new Promise((resolve, reject) =>{
    let success = true;
    if(success){
        resolve("Data Fetched Successfully")
    }else{
        reject("error while fetching data")
    }

});

myPromise.then((result)=>{
    console.log(result);
}).catch((error) =>{
    console.log("Error");
})
//resolve : success
//reject: error
//.then: return in success
//catch: run when error 