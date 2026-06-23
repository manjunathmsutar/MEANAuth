import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        require:true,
        unique:true
    },
    password:{
        type:String,
        require:true,
    },
    role:{
        type:String,
        require:true,
        enum:['admin','manager','user']
    },
},
{
    timestamps:true
}
)
export default mongoose.model("user",userSchema)