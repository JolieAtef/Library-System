import { bookModel } from "../../database/models/book.model.js";


export const addBook = async (req , res)=>{
    let {title, author, publishedYear, availableCopies} = req.body
    let data = await bookModel.create({title, author, publishedYear, availableCopies} )
    if(data){
        res.json({message:"Book Added Successfully",data})
    }else{
        res.json({message:"something went wrong"})
    }
}

export const getAllBooks = async (req ,res)=>{
    let{sortBy} = req.query
    let data = await bookModel.find().sort(sortBy)
    if(data.length==0){
        res.json({message:"No books"})
    }else{
        res.json({message:"books data",data})
    }
}


export const updateBook = async (req , res)=>{
    let{id}= req.params
    let {title, author, publishedYear, availableCopies} = req.body
    let data = await bookModel.findByIdAndUpdate(id ,{title, author, publishedYear, availableCopies}, {new:true})
    if(data){
        data.__v+=1
        await data.save()
        res.json({message:"book updated successfully",data})
    }else{
        res.json({message:"book not found"})
    }
}

export const deleteBook = async (req ,res)=>{
    let{id}= req.params
    let data = await bookModel.findByIdAndDelete(id)
    if(data){
        res.json({message:"book deleted successfully",data})
    }else{
        res.json({message:"book not found"})
    }
}

export const bookSearch = async(req ,res )=>{
    let {search , page = 1, limit = 3} =req.query
    let skip = (parseInt(page) - 1) * parseInt(limit);
    let books =await bookModel.find({
        $or: [
          { title: { $regex: search, $options: "i" } },   // partial, case-insensitive
          { author: { $regex: search, $options: "i" } }   // partial, case-insensitive
        ]
      }).skip(skip).limit(parseInt(limit));

    if(books.length==0){
        res.json({message:"No books"})
    }else{
        res.json({message:"books data",books})
    }
}


   
      

