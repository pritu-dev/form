import mongoose from "mongoose";
import User from "./models/userModel.js";

import joi from "joi";

const joiUserSchema = joi.object({
  user : joi.object({
    username : joi.string().required(),
    email : joi.string().required(),
    password : joi.string().required(),
  }).required()
});

export default joiUserSchema;