import mongoose from "mongoose";

const userSchema = mongoose.Schema({
   email:{
    type:String,
    required:true,
    unique:true
   },
   password:{
    type:String,
    required:true,
   },
   name:{
    type:String,
    required:true,
   },
   role:{
     type:String,
     enum:['admin', 'member'],
     default:"member"
   } 
},{
    timestamps:true 
})


export const userModel = mongoose.model("users",userSchema)