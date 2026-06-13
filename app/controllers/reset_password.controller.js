import userModel from "../models/user.model.js";
import {genSalt, hash} from "bcrypt";

const resetPasswordController = async (req,res)=>{
    const {userId,password} = req.body

    try{

        const salt = await genSalt(12)
        const passwordHash = await hash(password,salt)

        await userModel.findOneAndUpdate({_id:userId},{
            password:passwordHash
        })

        res.json({
            message:"password reset successful"
        })
    }catch (e) {
        return res.status(500).json({
            message:e.message
        })
    }
}

export  default resetPasswordController()