
import {userModel} from "../../database/models/user.model.js"
import { bookModel } from "../../database/models/book.model.js"
import { transactionModel } from "../../database/models/transaction.model.js"


export const borrowBook = async(req , res)=>{
    let{userId , bookId}=req.body
    let user = await userModel.findById(userId)
    if(!user){
        return res.json({message:"user not found"})
    }
    let book = await bookModel.findById(bookId)
    if(!book){
        return res.json({message:"book not found"})
    }
    if(!book.isAvailable){
        return res.json({message:"book is not available"})
    }

    let trans = await transactionModel.create({userId ,bookId, status:'borrowed' })
    if(trans){
        book.availableCopies-=1
        if(book.availableCopies==0){
            book.isAvailable=false
        }
        await book.save()
        await trans.populate("bookId")
        res.json({message:"user borrow the book",trans})
    }else{
        res.json({message:"something went wrong"})
    }
}  


export const returnBook = async (req ,res)=>{
    let {id} = req.params
    let trans = await transactionModel.findByIdAndUpdate(id , {returnDate:Date.now(), status:"returned"})
    if(trans){
         let book = await bookModel.findById(trans.bookId)
         book.availableCopies+=1
         if(!book.isAvailable){
            book.isAvailable=true
         }
         book.__v+=1
         await book.save()
         await trans.populate("bookId")
         res.json({message:"user return the book",trans})
    }else{
        res.json({message:"something went wrong"})
    }
}


export const getUserTransactions = async (req ,res)=>{
    let data = await transactionModel.find({userId:req.user.id}).populate("bookId")
    if(data.length==0){
        res.json({message:"No transactions for this user"})
    }else{
        res.json({message:"user transactions",data})
    }
}

export const getAllTransactions = async (req ,res )=>{
     let {status}=req.query
     let data = await transactionModel.find({status}).sort({borrowDate:-1})
     
     if(data.length == 0 ){
        res.json({message:"No transactions"})
     }else{
        
        res.json({message:"transactions data",data})
     }
}
