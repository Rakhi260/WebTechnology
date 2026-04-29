// What is Node js?
// Node js a run time environment that lets you run js on server side or outside the browser.
// It is built on chromes v8 js engine
// It is used to create fast and scaleable web application

// What is Express js?
// Express is a minimal and flexible web framework for node js
// It helps to handle routes, middleware and http request easily
// It makes backend development fast and simple

// Why we use Express js?
// It simplifies server creation in node js ,it offers powerful features like routing, 
// middleware, static file serving and error handling

// What is npm?
// npm means node package manager
// npm is a tool to install packages or libraries from the node js ecosystem

// npm init -y and npm init difference
// npm init
// npm install express

// what is package.json
// difference between package.json and packagelock.json
// difference between dependencies and dev dependencies

// activity:
// http method with real time example

const express = require('express')
const app = express()
const port = 3000
let time = new Date()

app.get('/time', (req, res) =>{
    let time = new Date()
   
    res.json({
   message : "Hello world!!!!!!",
   current_time : time

})
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
//if u want to see changes when done in js file npm install -g nodemon
// nodemon __filename.js