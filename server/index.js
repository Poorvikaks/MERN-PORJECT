const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const Employeemodel = require('./models/Employeemodel')

const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect('mongodb://127.0.0.1:27017/employee')

app.post("/login", (req, res) => {
  console.log("Request body:", req.body); // 🔥 ADD THIS

const {email, password}= req.body
Employeemodel.findOne({email:email})
.then(user =>{
    if(user){
        if(user.password === password){
            res.json("success")
        }
        else{
            res.json("password is incorrect ")
        }
    }else{
        res.json("no record")
    }
})
});

app.post("/register", (req, res) => {
  console.log("Request body:", req.body); // 🔥 ADD THIS

  Employeemodel.create(req.body)
    .then(employee => {
      console.log("Saved:", employee);
      res.json(employee);
    })
    .catch(err => {
      console.error("CREATE ERROR:", err); // 🔥 ADD THIS
      res.status(500).json({ error: err.message });
    });
});



app.listen(3001, ()=>{
    console.log("server is running")
})