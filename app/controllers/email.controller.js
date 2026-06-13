import nodemailer from "nodemailer"
import { EMAIL_PASSWORD, EMAIL_SMTP_PORT, EMAIL_USER} from "../config/config.js";
import {
    recovery_password_email_template,
    verification_email_template
} from "../email_templates/recovery_password_email.js";

const emailTransporter = nodemailer.createTransport({
    port:EMAIL_SMTP_PORT,
    secure:false,
    service:"gmail",
    auth:{
        user:EMAIL_USER,
        pass:EMAIL_PASSWORD
    }
})


const accountPasswordRecoveryEmailSender = async (accountEmail,accountRecoveryId)=>{

    const recoveryEmailTemplate = recovery_password_email_template(accountRecoveryId)
    try{
        await emailTransporter.sendMail({
            from:EMAIL_USER,
            to:accountEmail,
            subject:"Password Reset email",
            html:recoveryEmailTemplate
        })
    }catch (e) {
        throw  Error(e.message)
    }
}

const accountEmailVerificationSender = async (user,accountEmail,verificationId)=>{

    const verificationEmailTemplate = verification_email_template(user,verificationId)
    try{
        await emailTransporter.sendMail({
            from:EMAIL_USER,
            to:accountEmail,
            subject:"Account verification email",
            html:verificationEmailTemplate
        })
    }catch (e) {
        throw  Error(e.message)
    }

}


export {accountPasswordRecoveryEmailSender,accountEmailVerificationSender}