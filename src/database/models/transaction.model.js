import mongoose from "mongoose";

const transactionSchema = mongoose.Schema({
    userId:{
        type:mongoose.Types.ObjectId,
        required:true,
        ref:"users"
    },
    bookId:{
        type:mongoose.Types.ObjectId,
        required:true,
        ref:"books"
    },
    borrowDate:{
        type:Date,
        required:true,
        default: Date.now
    },
    returnDate:{
        type:Date,
    },
    status:{
        type:String,
        required:true,
        enum:['borrowed', 'returned']
    }
})


export const transactionModel= mongoose.model("transactions",transactionSchema)