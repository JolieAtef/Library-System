import mongoose from "mongoose";


export const databaseConnection=()=>{
     mongoose.connect("mongodb://localhost:27017/library").then(()=>{
        console.log("database connected")
     }).catch((err)=>{
        console.log(err)
     })
}

