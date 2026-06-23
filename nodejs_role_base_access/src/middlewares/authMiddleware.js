import jwt from "jsonwebtoken"

const verifyToken = (req,res,next)=>{
let token;
let authHeader = req.headers.Authorization || req.headers.authorization
if(authHeader && authHeader.startsWith("Bearer")){
    token = authHeader.split(" ")[1];
    if(!token){
    return  res.status(401).json({message:"No Token Access Denied"}) 
    }
    try{
    const decode = jwt.verify(token, process.env.JWT_SECRET);
       req.user = decode;
       next();
    }catch(error){
     res.status(401).json({message:"token Not Valid or Expired"});
    }
}else{
  return  res.status(401).json({message:"No Token Access Denied"})  
}
}

export default verifyToken;