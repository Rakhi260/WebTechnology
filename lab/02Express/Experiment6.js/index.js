//creating route using middleware function
//middleware is a function that runs before sending a response, it can check data,log info,authenticate user value
//real world application: 
//middleware syntax
const express = require('express')
const app = express()
const port = 3000

//middleware function
app.use((req,resp,next) =>{
    console.log("Data received",new Date());
    next(); //without next request will be hang
})

app.get('/about',(req,res) =>{
    console.log("About page");
})

app.get('/home',(req,res) =>{
    console.log("Home page");
})

app.listen(port, () =>{
    console.log(`Example app listening on port ${port}`)
})