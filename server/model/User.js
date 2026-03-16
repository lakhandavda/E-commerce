import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullName:{
        type:String
    },
    email:{
        type:String
    },
    password:{
        type:String
    },
    phone:{
        type:Number
    },
    role:{
        type:String,
        default:"user",
        enum:["user", "admin"]
    }

})


export default mongoose.model("User", userSchema);