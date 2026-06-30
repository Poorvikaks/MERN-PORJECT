import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from 'axios'
import { useNavigate } from "react-router-dom";

function SignupForm() {

  const [name, setName] = useState()
  const [email, setEmail] = useState()
  const [password, setPassword] = useState()
  const navigate = useNavigate()

  const handlesubmit = (e) => {
    e.preventDefault()
    axios.post('http://localhost:3001/register',{name,email,password})
    .then(result =>  {console.log(result)
    navigate('/login')}
  )
    .catch(err=> console.log(err))
  }
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", backgroundColor: "#6c757d" }}
    >
      <div
        className="card p-4 shadow"
        style={{ width: "350px", borderRadius: "8px" }}
      >
        <h3 className="text-center mb-4">Register</h3>
        <form onSubmit={handlesubmit}>
          {/* Name */}
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter Name"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
            {/* Register Button */}
        <button type="submit" className="btn btn-success w-100 mb-3">
          Register
        </button>
        </form>
      

        {/* Login Section */}
        <p className="text-center mb-2">Already Have an Account</p>
        <Link to='/login' className="btn btn-outline-secondary w-100">
          Login
        </Link>
      </div>
    </div>
  );
}

export default SignupForm;
