// difference between let,const,var
// const = keeps the variable value same throughout
// var = keeps the latest updated value
// let = acts according to scope 
document.write("--- ABOUT LET,CONST VAR ---"+ "<br>");
const n = "Rakhi patil";
// n = "Rakhi";
//document.write(n);

let a = 10;
var b = 20;

{
    let a = 200;
    var b = 300;
    document.write("Inside scope: <br>",a+ "<br>");
    document.write("Inside scope: <br>",b+ "<br>");
}

document.write("outside scope: <br>",a+ "<br>");
document.write("outside scope: <br>",b+ "<br>");
document.write("--- VARIABLE DECLARATION --- <br>");
//Variable declarations
//type of null is object
//type of undefined is undefined
let account_id = 2000
let account_name = "Rakhi Patil"
let is_active = true
let empty =  null
let u;

document.write(account_id+ "<br>");
document.write(account_name+ "<br>");
document.write(is_active+ "<br>");
document.write(empty+ "<br>");
document.write(u+ "<br>");

document.write("--- Datatype of variable ---<br>")
document.write(typeof(account_id)+ "<br>");
document.write(typeof(account_name)+ "<br>");
document.write(typeof(is_active)+ "<br>");
document.write(typeof(empty)+ "<br>");
document.write(typeof(u)+ "<br>");

document.write("--- ACTIVITY - 01 : DISPLAY STUDENT INFO ---<br>")

let student_id = 98;
let student_name = "Rakhi Patil"
let student_age = 20;

document.write("Student ID: ",student_id+ "<br>");
document.write("Student Name: ",student_name+ "<br>");
document.write("Student Age: ", student_age+ "<br>");

document.write("--- ACTIVITY - 02 : CHECK IF NUM IS ODD OR EVEN ---<br>")

let num = 5;

if (num % 2 == 0)
    document.write("Number is even<br>");
else
    document.write("Number is odd<br>");
    
document.write("--- ACTIVITY - 03 : DISPLAY NUMBERS USING LOOP ---<br>")

document.write("Printing numbers using loops<br>");
for(let i = 0; i <= 10 ; i++)
    document.write(i+ "<br>");
    
document.write("--- //ACTIVITY - 04 : CHECK STUDENT GRADE ---<br>")

let marks = 70;
if (marks >= 90)
    document.write("Student got A+ Grade<br>");
else if (marks >= 80)
    document.write("Student got A Grade<br>");
else if (marks >= 70)
    document.write("Student got B Grade<br>");
else if (marks >= 60)
    document.write("Student got c Grade<br>")