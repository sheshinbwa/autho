import mongoose from "mongoose";


const pendingUserSchema = new mongoose.Schema({
    firstName:{
        type: String,
        required:true
    },
    lastName:{
        type: String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    dateOfBirth:{
        type:String,
        required:true
    }
},{
    timestamps:true
})


const pendingUserModel = mongoose.model('pendingUser',pendingUserSchema)
export  default  pendingUserModel