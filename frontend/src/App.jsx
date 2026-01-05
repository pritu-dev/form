import React from 'react';
import { Routes, Route } from "react-router-dom";
import Form from "./Form.jsx";
import Dashboard from "./Dashboard.jsx";
import SignIn from "./SignIn.jsx";

function App() {
  return (
    <>
     <Routes>
        <Route path="/" element={<Form />} /> 
        <Route path="/form" element={<Form/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/login" element={<SignIn/>}/>
     </Routes>
      
    </>
  )
}

export default App
