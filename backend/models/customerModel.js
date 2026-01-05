import mongoose from "mongoose";
import {Schema} from "mongoose";
// import Order from "./orderModel.js";

const customerSchema = mongoose.Schema({
    name: String,
    orders : [{
        type: Schema.Types.ObjectId,
        ref: "Order"
    }]
})

const Customer = mongoose.model("Customer", customerSchema);

export default Customer;