import express from "express";
import mongoose from "mongoose";
import User from "../models/userModel.js";
import Customer from "../models/userModel.js";
import passport from "passport";
// import joiUserSchema from "../joi.js";

// /users
export const index = async(req,res) => {
   const { username,password,email } = req.body; 
   let newuser = new User({
    username,
    email
   });
   let registerUser = await User.register(newuser,password);
   console.log(registerUser);
   res.json({success:true, data:registerUser })
};

export const login = async (req,res) => {
  let {username} = req.body;
  res.json({success:true, data: username})
};

export const showUser = (req,res) => {
  let formdata = req.body; 
  console.log(formdata);
  res.json({success:true, data:formdata })
}

//find User

export const findUser = async (req,res) => {
let data = await Customer.find({}).populate("orders");
console.log(data);
res.json({sucess:true, customer: data});
}



