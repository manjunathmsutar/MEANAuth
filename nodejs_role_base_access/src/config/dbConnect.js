import mongoose from "mongoose";
import dotenv from 'dotenv/config';

const dbconnect = async ()=>{
 await mongoose.connect(process.env.DB_String)
 console.log("dbconnected")
}
export default dbconnect;