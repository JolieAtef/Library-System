import express from "express"
import { auth, isAdmin, isBorrower } from "../../middleware/auth.js"
import { borrowBook, getAllTransactions, getUserTransactions, returnBook } from "./transaction.service.js"

let router = express.Router()

router.post("/borrow",auth,borrowBook)

router.put("/return/:id",auth, isBorrower ,returnBook)
 
router.get("/user",auth , getUserTransactions)

router.get("/all",auth , isAdmin , getAllTransactions)

export default router