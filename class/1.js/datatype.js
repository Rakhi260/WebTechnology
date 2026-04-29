// Memory : stack + heap
// 1.stack : primitive use whatever you can declare variable it gives copy
// 2.Heap: Non-primitive it gives reference original value

// 1.stack: whenever use initialise new values it will give initialised value only
console.log("Example 01 : Stack");

let myYoutube_name = "RBP";
let newYoutube_name = myYoutube_name;
newYoutube_name = "RBP";
console.log(myYoutube_name);
console.log(newYoutube_name);

//2.heap: whenever same variable is initialised again and again then the value of original and old value is same
console.log("Example 02 : Heap")
let user1 = {
    Email : "rakhipatil2605@gmail.com",
    fname : "bhalchandra",
    id : "23UAM098",
} ;
let user2 = user1;
user2.Email = "nishitapatil7777@gmail.com"
console.log(user1.Email);
console.log(user2.Email);

// 1.primitve datatype is store in stack when we assign one variable to another
// a copy is made so changing one doesnt affect to others

// 2.non-primitive datatype save in heap memory when we assign one object to  
// another variable reference is copied not the value so if we change one 
// both variables changes can be seen

