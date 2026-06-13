import  express from "express"
import cors from "cors"
import path from "path"
import cookieParser from "cookie-parser";
import { fileURLToPath } from "url";
import connectDb from "./config/db.js";
import {CORS_ORIGIN, PORT} from "./config/config.js";
import authRoutes from "./routes/authentication.route.js";
import userRoutes from "./routes/user.route.js";

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

app.use(cookieParser())
const corsOptions = {
  origin:CORS_ORIGIN,
  credentials:true
}

app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static(path.join(__dirname,"../dist")))
app.use(authRoutes)
app.use(userRoutes)

app.get("/{*splat}",(req,res)=>{
  res.sendFile(path.join(__dirname,"../dist","index.html"))
})

app.listen(PORT || 4000,async ()=>{
    await connectDb()
    console.log('server started')
})