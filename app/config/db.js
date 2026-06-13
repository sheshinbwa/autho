import mongoose from "mongoose";
import {DATABASE_URL} from "./config.js";

const connectDb = async ()=>{
    try{
        await mongoose.connect(DATABASE_URL)
        console.log("database connected")
    }catch (e) {
        console.log("database connection failed",DATABASE_URL)
        console.log(e.message)
    }
}

export default connectDb