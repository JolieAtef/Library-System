import express from "express"
import { login, profileRetrieval, registration } from "./user.service.js"
import { auth, loginLimiter } from "../../middleware/auth.js"

let router = express.Router()

router.post("/register",registration)

router.post("/login",loginLimiter,login)

router.get("/profile",auth,profileRetrieval)



export default router