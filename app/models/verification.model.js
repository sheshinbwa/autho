import mongoose from "mongoose";


const verificationSchema = new mongoose.Schema({
    userId:{
        type:String,
        required:true
    },
    verificationId:{
        type:String,
        required:true,
    },
    expiresAt:{
        type:Date,
        required:true
    },
    fullName:{
        type:String,
        required:true
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    expired:{
        type:Boolean,
        default:false
    }
},{
    timestamps:true
})

const verificationModel = mongoose.model("verificationModel",verificationSchema)
export  default  verificationModel