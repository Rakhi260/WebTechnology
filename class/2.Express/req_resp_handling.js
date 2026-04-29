//handling request and response
//express application handle http request and response
app.use((requestAnimationFrame,resizeBy,next) =>{})
//request: request object conatains information about client request
//e.g:query parameters,url, headers,request module

const express = require('express') //import statement
const app = express() // 
const port = 3000

//query parameter : localhost:3000/user?name="Rakhi"
app.get('/user',(req,res) =>{
    console.log("localhost:3000/user?name="Rakhi)
})

//response object send data back to the client
//common response methods:
//response.send = send text 
//response.json = send json
//response.status = send http status
//response.sendfile = send file