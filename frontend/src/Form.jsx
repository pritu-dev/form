import React from 'react';
import { useState } from 'react';
import { useNavigate } from "react-router-dom";

import axios from "axios";

export default function Form () {

const [inputChange,setChange] = useState({
   username:"",
   password: "",
   email: "",
   age: ""
});
  const navigate = useNavigate();

let handleInputChange = (event) => {
    setChange((prev) => {
    return {...prev, [event.target.name] : event.target.value}; 
 })
}

 let onSubmit = async (event) => {
   event.preventDefault();
   let res = await axios.post("http://localhost:8080/users", inputChange);
   console.log(res.data);
   navigate("/dashboard")
 }
//   const onSubmit = (event) => {
//     event.preventDefault();
//     // Directly backend URL पर redirect
//     window.location.href = "http://localhost:8080";
//   };







    return(
        <div style={{display:"flex", justifyContent:"center", marginTop:"3rem" }}>
            <form onSubmit={onSubmit}>
             <h1 style={{textAlign:'center'}}>Signup</h1>
            <h2>{inputChange.username}</h2>
                <label htmlFor="username">username : </label> 
                <input type="text" 
                placeholder='enter username'
                id="username" 
                name="username"
                value={inputChange.username}
                onChange={() => handleInputChange(event) }
                /> <br /><br />

                <label htmlFor="password">password : </label>
                <input type="password" 
                placeholder='enter password'
                id="password" 
                onChange={() => handleInputChange(event) }
                name="password" /><br /><br />

                <label htmlFor="email">email : </label>
                <input type="text" 
                placeholder='enter email'
                id="email" 
                name="email" 
                onChange={() => handleInputChange(event) }/><br /><br />
               
                <button>Submit</button>
            </form>
        </div>
    )
}