const mongoose = require('mongoose')

const employeeschema= new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  }
})

const Employeemodel= mongoose.model("employees", employeeschema)
module.exports= Employeemodel