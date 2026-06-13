import {Router} from "express";
import {authMiddleware} from "../middlewares/auth.middleware.js";

const userRoutes = Router()
//userRoutes.use(authMiddleware)

userRoutes.get("/user/:id",async (req,res)=>{
    const {id} = req.params

    res.json({
        userId:id,
        name:"sheshi"
    })
})

export default  userRoutes