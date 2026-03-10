import express from "express"
import mongoSanitize from "express-mongo-sanitize";
import { databaseConnection } from "./database/connection.js"
import userRouter from "./modules/user/user.controller.js"
import bookRouter from "./modules/book/book.controller.js"
import transactionRouter from "./modules/transaction/transaction.controller.js"

export const bootstrap=()=>{
    const app =express()
    app.use(express.json())
    databaseConnection()
    app.use((req, res, next) => {
        if (req.body) mongoSanitize.sanitize(req.body);
        if (req.params) mongoSanitize.sanitize(req.params);
        if (req.query) mongoSanitize.sanitize(req.query);
        next();
    });

    app.use("/users" ,userRouter)
    app.use("/books",bookRouter)
    app.use("/transactions",transactionRouter)

    

    app.listen(3000, ()=>{
        console.log("server running on port 3000")
    })
}