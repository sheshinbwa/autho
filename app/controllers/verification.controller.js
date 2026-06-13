import userModel from "../models/user.model.js";
import accountRecoveryModel from "../models/account_recovery.model.js";
import verificationModel from "../models/verification.model.js";
import pendingUserModel from "../models/pending_user.model.js";
import {accountPasswordRecoveryEmailSender} from "../controllers/email.controller.js"
import {genSalt, hash} from "bcrypt";

const accountPasswordRecoveryEmailSenderController = async (req,res)=>{
    const {email} = req.body

    try{
        const user = await userModel.findOne({email})

        if (!user){
            return res.status(403).json({
                statusMessage:"ACCOUNT DO NOT EXIST",
                message:"account do not exist with that email"
            })
        }

        const {_id,firstName,lastName} = user
        const verificationId = crypto.randomUUID()
        const expiresAt = Date.now() + (3 * 60 * 60 * 1000)

        const data = {
            userId:_id,
            fullName: `${firstName} ${lastName}`,
            verificationId,
            expiresAt
        }

        await  accountRecoveryModel.create(data)

        await accountPasswordRecoveryEmailSender(email,verificationId)

        return res.json({
            statusMessage:"EMAIL SENT",
            message:"check your email,account password recovery link has been sent"
        })
    }catch (e) {
        return res.status(500).json({
            message:e.message
        })
    }

}


const accountPasswordRecoveryVerifierController = async (req,res)=>{
    const {verificationId} = req.params

    try{

        const findVerificationCode = await accountRecoveryModel.findOne({
            verificationId
        })

        if (!findVerificationCode){
            return  res.json({
                statusMessage:"INVALID LINK",
                message:"invalid password recovery link"
            })
        }
        
        if(findVerificationCode.isResetLinkUsed){
            return  res.json({
                statusMessage:"USED LINK",
                message:"this recovery link has been used"
            })

        }

        const currentTime = Date.now()
        const expiresAt = findVerificationCode.expiresAt

        if (currentTime > expiresAt) {
            await accountRecoveryModel.updateOne({verificationId},{
                isResetLinkUsed:true,
                expired:true
            })

            return res.json({
                statusMessage:"EXPIRED LINK",
                message:"expired password recovery link"
            })

            await accountRecoveryModel.findOneAndUpdate({verificationId},{
                isResetLinkUsed:true,
                expired:true
            })

            res.json({
                statusMessage:"VALID LINK",
                message:"password reset link verified",
                id:findVerificationCode._id,
            })
        }
    }catch (e) {
        return res.status(500).json({
            message:e.message
        })
    }
}

const addUserAfterVerificationController = async (req,res)=>{
    const {verificationId} =  req.params

    try{

        const findUserVerificationCode = await verificationModel.findOne({verificationId})

        if (!findUserVerificationCode){
            return res.json({
                statusMessage:"INVALID LINK",
                message:"invalid verification link"
            })
        }

        if (findUserVerificationCode.isVerified){
            return res.json({
                statusMessage:"USED LINK",
                message:"this verification link has  already been used"
            })
        }

        const currentTime = Date.now()
        const expiresAt = findUserVerificationCode.expiresAt
        const userId = findUserVerificationCode._id

        if (currentTime > expiresAt){
            await pendingUserModel.findOneAndDelete({_id:userId})
            await verificationModel.findOneAndUpdate({verificationId},{
                isVerified:false,
                expired:true
            })

            return res.json({
                statusMessage:"EXPIRED LINK",
                message:"account verification link has expired"
            })
        }

        const _id = findUserVerificationCode.userId

        const pendingUser = await pendingUserModel.findOne({_id})

        const {firstName,lastName,email,password,dateOfBirth} = pendingUser

        await  verificationModel.findOneAndUpdate({verificationId},{
            isVerified:true,
            expired:true
        })
        await pendingUserModel.findOneAndDelete({_id})
        await userModel.create({
            firstName,
            lastName,
            email,
            password,
            dateOfBirth
        }).then(user=>{
            if (!user){
                return res.json({
                    statusMessage:"VERIFICATION INCOMPLETE",
                    message:"your account has not been verified"
                })
            }

            res.json({
                statusMessage:"VERIFICATION COMPLETE",
                message:"your account has been verified"
            })
        })
    }catch (e){
        return res.status(500).json({
            message:e.message
        })
    }
}


const setNewPasswordController = async (req,res)=>{
    const {userId,password} = req.body

    try{

        const _id = userId
        const salt = await genSalt(12)
        const hashPassword = await hash(password,salt)
        await userModel.findOneAndUpdate({_id},{
            password:hashPassword
        })
        res.json({
            statusMessage:"PASSWORD RESET",
            message:"password reset successfull"
        })
    }catch(e){
        return res.status(500).json({
            
            message:e.message
        })
    }
}

export {accountPasswordRecoveryEmailSenderController,accountPasswordRecoveryVerifierController,addUserAfterVerificationController,setNewPasswordController}