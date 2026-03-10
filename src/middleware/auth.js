
import jwt from "jsonwebtoken"
import rateLimit from "express-rate-limit";
import { transactionModel } from "../database/models/transaction.model.js";


export const generateToken = (user)=>{
      let signature =""
      switch(user.role){
        case "member":
            signature="s_m";
            break;

        case "admin":
            signature="s_a"
            break;
        
        default:
            break;
      }
      let token = jwt.sign({id : user._id}, signature)
      return {token}
}


export const auth = (req ,res , next)=>{
     let {authentication}= req.headers
     let [bearer , token]=authentication.split(" ")

     let signature =""
      switch(bearer){
        case "member":
            signature="s_m";
            break;

        case "admin":
            signature="s_a"
            break;
        
        default:
            break;
      }

      let decode = jwt.verify(token , signature)
      req.user=decode
      req.bearer = bearer

      next()
}


export const isAdmin = (req ,res ,next)=>{
     if(req.bearer=="admin"){
          next()
     }else{
        res.json({message:"user haven`t access"})
     }
}


export const isBorrower = async (req ,res ,next)=>{
    let trans = await transactionModel.findById(req.params.id)
    if(req.user.id== trans.userId || req.bearer=="admin"){
        next()
   }else{
      res.json({message:"not the borrower"})
   }
}

export const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 5, 
    message: {
      message: "Too many login attempts. Try again later."
    },
    standardHeaders: true,
    legacyHeaders: false
  });

