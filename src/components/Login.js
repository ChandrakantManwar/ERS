import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  function onChange(e) {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  }

  function login(e) {
    e.preventDefault();
    //http://localhost:8080/auth
    axios
      .post("http://localhost:8080/auth/login", loginData)
      .then((response) => {
        console.log(response.data);

        localStorage.setItem("token", response.data.token);

        navigate("/");
      })
      .catch((error) => {
        console.log(error);
        alert("Invalid username or password");
      });
  }

  return (
    <div className="container mt-5">
      <h2>Login</h2>

      <form onSubmit={login}>
        <input
          className="form-control mb-3"
          type="text"
          name="username"
          placeholder="Username"
          value={loginData.username}
          onChange={onChange}
        />

        <input
          className="form-control mb-3"
          type="password"
          name="password"
          placeholder="Password"
          value={loginData.password}
          onChange={onChange}
        />

        <button className="btn btn-primary" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}
