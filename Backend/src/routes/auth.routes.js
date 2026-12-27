import express from "express";

import { signOut, signUp } from "../controllers/auth.controller.js"
import { signIn, sendOtp, verifyOtp, resetPassword } from "../controllers/auth.controller.js";

const authRouter = express.Router()

authRouter.post("/signup", signUp)
authRouter.post("/signin", signIn)
authRouter.get("/signOut", signOut)
authRouter.post("/sendOtp", sendOtp)
authRouter.post("/verifyOtp", verifyOtp)
authRouter.post("/resetPassword", resetPassword)

export default authRouter