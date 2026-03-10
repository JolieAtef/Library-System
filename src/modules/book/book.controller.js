import express from "express"
import { addBook, bookSearch, deleteBook, getAllBooks, updateBook } from "./book.service.js"
import { auth, isAdmin } from "../../middleware/auth.js"

let router = express.Router()


router.post("/",auth,isAdmin,addBook)

router.get("/",auth,getAllBooks)

router.put("/:id",auth,isAdmin,updateBook)

router.delete("/:id",auth,isAdmin,deleteBook)

router.get("/search",auth, bookSearch)


export default router