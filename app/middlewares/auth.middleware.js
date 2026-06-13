import jwt from "jsonwebtoken"
import {JWT_SECRET} from "../config/config.js";
import userModel from "../models/user.model.js";
const authMiddleware = async (req,res,next)=>{
    const authHeader = req.header("Authorization")
    try {
        if (!authHeader){
            return res.status(401).json({
                message:"unauthorized"
            })
        }

        const jwtToken = authHeader.split('')[1]

        if (!jwtToken){
            return res.status(401).json({
                message:"no jwt token"
            })
        }

        const verifyToken =  jwt.verify(jwtToken,JWT_SECRET)
        req.user = verifyToken

        next()
    }catch (e) {
        return  res.status(401).json({
            message:"invalid or expired token"
        })
    }
}


const persistUserSession = async (req,res,) => {
    const jwtToken = req.cookies
    try { 
        if (!jwtToken.token){
            console.log("no token")
            return res.status(401).json({
                message:"unauthorised user"
            })
        }
        
        const verifyToken =  jwt.verify(jwtToken.token,JWT_SECRET)
        const user = await userModel.findOne({_id:verifyToken.userId})
        const email = user.email
        res.json({
            statusMessage:"AUTHORISED",
            message:"authorised user",
            email
        })

    }catch (e) {
        return  res.status(401).json({
            message:"invalid or expired token"
        })
    }
}

export    {authMiddleware,persistUserSession}