import  bcrypt from "bcrypt"
import jwt from  "jsonwebtoken"
import userModel from "../models/user.model.js";
import {JWT_SECRET} from "../config/config.js";

const  loginController = async (req,res) =>{
    const {email,password} = req.body

    try{
        const findUser = await  userModel.findOne({email})

        if (!findUser){
            return res.json({
                statusMessage:"EMAIL NOT FOUND",
                message:"email not found"
            })
        }
        
        const userPassword = findUser.password
        const passwordMatched = await bcrypt.compare(password,userPassword)
        
        if (!passwordMatched){
            return res.json({
                statusMessage:"INCORRECT PASSWORD",
                message:"incorrect password"
            })
        }

        const payload = {
            userId: findUser._id
        }

        const token = await jwt.sign(payload,JWT_SECRET)

        res.cookie("token",token,{
            sameSite:"strict",
            secure:true,
            httpOnly:true
        })

        res.json({
            statusMessage:"LOGIN SUCCESSFUL",
            email,
            message:'login successful'
        })

    }catch (e) {
        return res.status(500).json({
            message:e.message
        })
    }
}


export default loginController
