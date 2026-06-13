import {config} from "dotenv";

config({
    path:`.env.${process.env.NODE_ENV || 'test'}.local`
})

export const {NODE_ENV,APP_BASEURL,PORT,JWT_SECRET,DATABASE_URL,CORS_ORIGIN,EMAIL_USER,EMAIL_PASSWORD,EMAIL_SMTP_PORT} = process.env