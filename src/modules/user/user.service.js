import { userModel } from "../../database/models/user.model.js";
import bcrypt from "bcrypt"
import { generateToken } from "../../middleware/auth.js";


export const  registration = async(req ,res)=>{
    let{email, password, name, role} = req.body
    let exsistEmail = await userModel.findOne({email})
    if(exsistEmail){
        res.json({message:"Email already exsist"})
    }
    let hashPassword = await bcrypt.hash(password , 10)
    let data = await userModel.create({email, password:hashPassword, name, role})
    if(data){
        res.json({message:"user register done successfully", data})
    }else{
        res.json({message:" something went wrong"})
    }

}

export const login = async(req ,res)=>{
    let {email , password}= req.body
    let user = await userModel.findOne({email})
    if(!user){
        return res.json({message:"user not found"})
    }
    let login = await bcrypt.compare(password , user.password)
    if(login){
        let{token}=generateToken(user)
        res.json({message:"login successfully",token})
    }else{
        res.json({message:"Email or password is incorrect"})
    }
}

export const  profileRetrieval = async(req ,res)=>{
    let user = await userModel.findById(req.user.id).select("-password")
    if(user){
        res.json({message:"user data", user})
    }else{
        res.json({message:"user not found"})
    }
}