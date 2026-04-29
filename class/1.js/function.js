// //simple function:
// function addTwonumbers(num1,num2){
//     let result= num1 + num2;
//     return result; // after return any line is not executed
//     console.log("Hello"); // doesnt give anything as the function ends at return
// }
// console.log(addTwonumbers(1,2));

// function userLogin(name){
//     return `${name} user login`
// }
// // console.log(userLogin("Rakhi"));
// console.log(userLogin()); //if the value is not passed in string it gives undefined output

//spread or rest operator : it assigns multiple data to single variable
// function myFunction(...num)
// {
//     return num;
// }
// console.log(myFunction(5,4,3));

// //arrow function
// const res = (a)=>
// {
//   return a;
// }
// console.log(res(1));

//this keyword story
function Coffee(){
    username = "Rakhi";
   console.log(this);
}

Coffee();

//arrow function
const arrowFunction = ()=>{
    username1 = "Rakhi Patil";
   console.log(this);
}

arrowFunction();

//when we use this keyword in simple function and output the
//variable then it gives the information about the object and the output

//when we use this keyword in arrow function and output the variable then
//it gives empty object {}