import {Router} from  "express"
import loginController from "../controllers/login.controller.js"
import registerController from "../controllers/register.controller.js";
import {
    accountPasswordRecoveryEmailSenderController,
    accountPasswordRecoveryVerifierController, addUserAfterVerificationController, setNewPasswordController
} from "../controllers/verification.controller.js";
import logoutController from "../controllers/logout.controller.js";
import { persistUserSession } from "../middlewares/auth.middleware.js";

const authRoutes = Router()

authRoutes.post("/login",loginController)
authRoutes.post("/persist-user-session",persistUserSession)
authRoutes.post("/logout",logoutController)
authRoutes.post("/register",registerController)
authRoutes.post("/set-new-password",setNewPasswordController)
authRoutes.post("/set-new-password/:verificationId",accountPasswordRecoveryVerifierController)
authRoutes.post("/password-recovery/email/sender",accountPasswordRecoveryEmailSenderController)
authRoutes.post("/verify-user/:verificationId",addUserAfterVerificationController)
export default authRoutes