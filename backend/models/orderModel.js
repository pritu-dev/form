import mongoose from "mongoose";

const orderSchema = mongoose.Schema({
    item : String,
    price: Number
})


let Order = mongoose.model("Order", orderSchema);
export default Order;