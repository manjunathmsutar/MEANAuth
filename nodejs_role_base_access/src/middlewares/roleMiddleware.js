const authurizeRoles = (...allowedRoles)=>{
    return (req,res,next)=>{
        if(!allowedRoles.includes(req.user.role)){
          return  res.status(403).json({message:" You Don't have Access "}) 
        }
        next();
    }
}
export default authurizeRoles;