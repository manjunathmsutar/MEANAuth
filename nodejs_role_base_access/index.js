import express from "express";
import dotenv from 'dotenv/config.js';
import dbconnect from "./src/config/dbConnect.js";
//import authRoutes from "./routes/authRoutes.js"
import authRoutes from "./src/routes/authRoutes.js"
import userRoutes from "./src/routes/userRoutes.js"
import cors from 'cors';
import verifyToken from "./src/middlewares/authMiddleware.js";
import userModel from "./src/models/userModel.js";
import cookieParser from 'cookie-parser'


const app = express();

//middlewares
app.use(express.json())
app.use(cors());
app.use(cookieParser())
//routes
app.use("/api/auth",authRoutes)
app.use("/api/user",userRoutes)

app.get("/",(req,res)=>{
    res.send("Node server is running")
})

dbconnect();
//server start
const PORT = process.env.PORT || 7001 ;
app.listen(PORT,()=>{
    console.log(`server is runing on port ${PORT}`)
})
