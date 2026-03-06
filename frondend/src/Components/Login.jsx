import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import axiosInstance from '../../axiosinterceptor';

const Login = () => {
    const navigate = useNavigate();
  const [user,setUser]=useState({
    userName:'',
    password:''
  })
   const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    axiosInstance.post("http://localhost:3000/user/login", user)
      .then((response) => {
        alert(response.data.message);

        if (response.data.usertoken) {
          localStorage.setItem("secretkey", response.data.usertoken); // store JWT token
          navigate("/home"); // redirect to home
        }
      })
    .catch ((error)=> {
       console.log(error) 
       alert('login failed')
    })
}

  return (
    <div>
         <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <div className="card p-4 shadow" style={{ width: "350px" }}>
        <h4 className="text-center mb-4">Login</h4>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">User Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter username"
              name="userName" value={user.userName} onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              name="password" value={user.password} onChange={handleChange}
              required
            />
          </div>

          <button className="btn btn-primary w-100">
            Login
          </button>
        </form>
      </div>
    </div>
    </div>
  )
}

export default Login