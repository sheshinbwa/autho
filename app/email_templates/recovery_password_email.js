import {APP_BASEURL} from "../config/config.js";

const  verification_email_template = (user,verificationId)=>{
    const template = `
    
<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Document</title>
    <style>
        *{
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body{
            background-color: #f2f2f2;
            font-family: Arial;
        }

        .email-body{
            background-color: #fff;
            width: 95%;
            justify-content: center;
            margin: 40px auto 0 auto;
            border-radius: 10px;
        }

        .logo{
            background-color: #1d1dff;
            font-size: 38px;
            color: #fff;
            text-align: center;
            padding: 10px 0;
            margin-bottom: 25px;
            text-transform: uppercase;
        }

        .email-hd{
            text-align: center;
            text-transform: capitalize;
            margin-bottom: 15px;
        }

        .email-details{
            text-align: center;
            font-size: 14px;
        }

        .reg-text{
            text-align: center;
        }
        .email-text{
            margin-bottom: 10px;
        }

        .recovery-link-wrap{
            margin: 20px 0;
        }

        .recovery-link{
            text-transform: capitalize;
            border-radius: 5px;
            text-decoration: none;
            background-color: #1d1dff;
            color: #fff;
            padding: 10px 50px;
        }

        .ignore-text{
            margin: 8px 0;
        }

        .contact{
            margin: 5px 0;
        }

        .contact-email{
            text-transform: capitalize;
            text-decoration: none;
        }

        .copy-rights{
            margin-top: 10px;
            text-transform: capitalize;
            background-color: #1d1dff;
            color: #fff;
            font-size: 16px;
            padding: 10px 0;
        }

        @media screen and (min-width: 768px){
            .email-body{
                width: 768px;
            }
        }
    </style>
</head>
<body>
    <div class="email-body">
        <div class="logo">Authorizify</div>
        <h1 class="email-hd">account verification email</h1>
        <div class="email-details">
            <p class="reg-text">${user.toLowerCase()} your account registration was successful</p>
            <p class="email-text">Click on the link below to verify your account</p>
            <p class="recovery-link-wrap">
                <a href="${APP_BASEURL}/verify-user/${verificationId}" class="recovery-link">verify account</a>
            </p>
            <p class="contact">
                <a  href="mailto:solomondickson737@gmial.com" class="contact-email">contact support</a>
            </p>
            <p class="copy-rights"> &copy; all rights reserved</p>
        </div>
    </div>
</body>
</html>
    `

    return template
}


const  recovery_password_email_template = (accountRecoveryId)=>{
    const template = `
    
        <!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Document</title>
    <style>
        *{
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body{
            background-color: #f2f2f2;
            font-family: Arial;
        }

        .email-body{
            background-color: #fff;
            width: 95%;
            margin: 40px auto 0 auto;
            border-radius: 10px;
        }

        .logo{
            background-color: #1d1dff;
            font-size: 38px;
            color: #fff;
            text-align: center;
            padding: 10px 0;
            margin-bottom: 25px;
            text-transform: uppercase;
        }

        .email-hd{
            text-align: center;
            text-transform: capitalize;
            margin-bottom: 15px;
        }

        .email-details{
            text-align: center;
            font-size: 14px;
        }

        .email-text{
            margin-bottom: 10px;
        }

        .recovery-link-wrap{
            margin: 20px 0;
        }

        .recovery-link{
            text-transform: capitalize;
            border-radius: 5px;
            text-decoration: none;
            background-color: #1d1dff;
            color: #fff;
            padding: 10px 50px;
        }

        .ignore-text{
            margin: 8px 0;
        }

        .contact{
            margin: 5px 0;
        }

        .contact-email{
            text-transform: capitalize;
            text-decoration: none;
        }

        .copy-rights{
            margin-top: 10px;
            text-transform: capitalize;
            background-color: #1d1dff;
            color: #fff;
            font-size: 16px;
            padding: 10px 0;
        }

        @media screen and (min-width: 768px){
            .email-body{
                width: 768px;
            }
        }
    </style>
</head>
<body>
    <div class="email-body">
        <div class="logo">Authorizify</div>
        <h1 class="email-hd">account recovery email</h1>
        <div class="email-details">
            <p class="email-text">Click on the link below to reset your account password</p>
            <p class="recovery-link-wrap">
                <a href="${APP_BASEURL}/set-new-password/${accountRecoveryId}" class="recovery-link">reset account password</a>
            </p>
            <p class="ignore-text">
                If you did not initiate this request please ignore
            </p>
            <p class="contact">
                <a  href="mailto:solomondickson737@gmial.com" class="contact-email">contact support</a>
            </p>
            <p class="copy-rights"> &copy; all rights reserved</p>
        </div>
    </div>
</body>
</html>
    `

    return template
}


export  {recovery_password_email_template,verification_email_template}