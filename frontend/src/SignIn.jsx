import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import dashboard from "./Dashboard.jsx";

function SignIn() {
  const [inputChange, setChange] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleInputChange = (event) => {
    setChange((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };


//  let handleSubmit = async (event) => {
//    event.preventDefault();
//    let res = await axios.post("http://localhost:8080/users/login", inputChange);
//    console.log(res.data);
//    navigate("/form")
//  }

let handleSubmit = async (event) => {
  event.preventDefault();

  try {
    const res = await axios.post("http://localhost:8080/users/login", inputChange, );
    console.log("Login success:", res.data);
    navigate("/dashboard");

  } catch (error) {
    console.error("Login failed:", error.response?.data || error.message);
    alert("Login failed");
  }
};

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "3rem" }}>
      <form onSubmit={handleSubmit}>
        <h1 style={{ textAlign: "center" }}>Login</h1>

        <label htmlFor="username">Username:</label>
        <input
          type="text"
          placeholder="enter username"
          id="username"
          name="username"
          value={inputChange.username}
          onChange={handleInputChange}
        />
        <br /><br />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          placeholder="enter password"
          id="password"
          name="password"
          value={inputChange.password}
          onChange={handleInputChange}
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default SignIn;
