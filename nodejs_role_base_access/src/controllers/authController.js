import userModel from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import cookieParser from 'cookie-parser'

export const  register  = async ( req, res )=>{
try {    
const {username,password,role} = req.body;
const userExists = await userModel.findOne({ username });
    if (userExists) {
      return res.status(400).json({ message: "User Already exist" });
    }
const hashpassword = await bcrypt.hash(password,10)
await userModel.create({
      username,
      password: hashpassword,
      role
    });
    res.json('User registered sucessfully')
} catch (error) {
    res.status(500).json({ message: "server error" });
  }
}

export const  login  = async ( req, res )=>{
  try{
    const { username,password} = req.body;

        // Check if user already exists
        const user = await userModel.findOne({ username });
      
        if(!user){
            return res.status(400).json({ message: "User not found" });
        }
        const match = await bcrypt.compare(password, user.password);
        if(!match){
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const token = jwt.sign(
            {id: user._id, role: user.role},
            process.env.JWT_SECRET,
            {expiresIn:"1m"}
        )
        const refreshToken  = jwt.sign(
            {id: user._id, role: user.role},
            process.env.JWT_SECRET_REFRESH,
            {expiresIn:"2m"}
        )

        res.cookie("refreshToken", refreshToken, {
           httpOnly:true,
           secure:false,
           sameSite:"strict"
        });
        
        res.status(200).json({message: "Login successful",
          token,refreshToken,
          user: {
                username: user.username,
                role: user.role
            }
        })

  } catch (error ){
        res.status(500).json({ message: "Server error", error });
  } 
};

export const refreshToken = async (req, res) => {

  const token = req.cookies.refreshToken;


  if (!token) {
    return res.status(401).json({ message: "No refresh token provided" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_REFRESH);
    const user = await userModel.findById(decoded.id);
    

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const newAccessToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    res.status(200).json({
      newAccessToken: newAccessToken,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Error refreshing token:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const logout = (req, res) => {
  try {
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
    });
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.error("Error logging out user:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
export const getUser = async (req,res)=>{

  const users = await userModel.find({});
  res.json({message:"welcome - Profile Data ",users})
}
