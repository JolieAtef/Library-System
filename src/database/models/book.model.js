import mongoose from "mongoose";

const bookSchema = mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    publishedYear:{
        type:Number,
        required:true
    },
    availableCopies:{
        type:Number,
        required:true,
        default:1
    },
    isAvailable:{
        type:Boolean,
        required:true,
        default:true
    }
},{
    timestamps:true
})

export const bookModel = mongoose.model("books",bookSchema)