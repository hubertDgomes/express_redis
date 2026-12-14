import mongoose from "mongoose";


const products = new mongoose.Schema({
    name : String,
    price : String,
    isAvail : Boolean,
    tag: String
})


export default mongoose.model("products" , products)