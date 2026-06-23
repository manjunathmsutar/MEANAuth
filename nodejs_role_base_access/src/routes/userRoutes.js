import express from "express"
import verifyToken  from "../middlewares/authMiddleware.js";
import authurizeRoles from "../middlewares/roleMiddleware.js";
import userModel from "../models/userModel.js";
import { getUser } from "../controllers/authController.js";
const router = express.Router()

router.get("/profile", verifyToken, getUser);

router.get("/admin", verifyToken,authurizeRoles("admin" ), async (req,res)=>{
   res.json({message:" Welcome Admin ", })
});
router.get("/manager", verifyToken, authurizeRoles("admin" , "manager"), (req,res)=>{
    res.json({message:" Welcome manager Admin "})
});
router.get("/user", verifyToken, authurizeRoles("admin" , "manager" , "user"),(req,res)=>{
    res.json({message:" Welcome user manager Admin"})
});

export default router;