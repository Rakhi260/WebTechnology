//creating dynamic routes
const express = require('express') 
const app = express()
const port = 3000

//array of objects
const users = [
    { id: 1, username: "Rakhi", role: "student" },
    { id: 2, username: "Priya", role: "student" },
    { id: 3, username: "Tony", role: "student" },
]

//get all users
app.get('/users',(req,res) =>{
       res.json(users)
    })

//get user by id(dynamically)
app.get('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id)

    const user = users.find(u => u.id === userId) 

    if (!user) {
        return res.status(404).json({ message: "User not found" })
    }

    res.json(user)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})



