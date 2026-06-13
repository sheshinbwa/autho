import userModel from "../models/user.model.js";
import jwt from  "jsonwebtoken"
import {JWT_SECRET} from "../config/config.js";
import {accountEmailVerificationSender} from "./email.controller.js";
import pendingUserModel from "../models/pending_user.model.js";
import verificationModel from "../models/verification.model.js";
import {genSalt, hash} from "bcrypt";
const registerController = async  (req, res)=>{
    const {firstName,lastName,email,password,dateOfBirth}= req.body

     try{

         const pendingUser = await pendingUserModel.findOne({email})

         if(pendingUser){
             return res.json({
                 statusMessage:"PENDING USER",
                 message:"a pending user account already exist with this email,please verify the account"
             })  
         }

        const userExist = await userModel.findOne({email})

         if (userExist){
             return res.json({
                 statusMessage:"USER EXIST",
                 message:"a user account already exist with this email"
             })
         }

         const salt = await  genSalt(12)
         const passwordHash = await hash(password,salt)

         const userData = {
             firstName,
             lastName,
             email,
             password:passwordHash,
             dateOfBirth
         }

         await pendingUserModel.create(userData).then(async (userAdded)=>{
            if (!userAdded){
                return res.json({
                    statusMessage:"REGISTRATION ERROR",
                    message:"sorry user registration failed"
                })
            }

            const userPayload = {
                userId:userAdded._id
            }



            let jwtToken = await jwt.sign(userPayload, JWT_SECRET)

            const {_id,firstName,lastName,email} = userAdded

            const verificationId = crypto.randomUUID()
            const expiresAt = Date.now() + (3 * 60 * 60 * 1000)

            const verificationPayload = {
                userId:_id,
                fullName:`${firstName} ${lastName}`,
                verificationId,
                expiresAt
            }

            await verificationModel.create(verificationPayload)
            await accountEmailVerificationSender(firstName,email,verificationId)

            res.cookie("token",jwtToken,{
                secure:true,
                sameSite:"strict",
                httpOnly:true
            })

            res.status(201).json({
                statusMessage:"PENDING REGISTRATION",
                email:email,
                message:'verify your email to complete registration'
            })
        })

    }catch (e) {
        return res.status(500).json({
            message:e.message
        })
    }
}

export default  registerController
