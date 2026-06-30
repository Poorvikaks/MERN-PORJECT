import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import SignupForm from './signupform';
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Loginpage from './Loginpage';

function App() {
  console.log("heyyyy");
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/register' element={<SignupForm/>}></Route>
        <Route path='/login' element={<Loginpage/>}>
        </Route></Routes></BrowserRouter>
  )
}

export default App
