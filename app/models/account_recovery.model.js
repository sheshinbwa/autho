import mongoose from "mongoose"

const accountRecoverySchema = new mongoose.Schema({
    userId:{
        type:String,
        required:true
    },
    fullName:{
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
    isResetLinkUsed:{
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

const accountRecoveryModel = mongoose.model('accountResetUser',accountRecoverySchema)

export  default  accountRecoveryModel