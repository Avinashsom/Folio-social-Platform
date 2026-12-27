import express from "express";

import { signOut, signUp,signIn,sendOtp,verifyOtp,resetPassword } from "../controllers/auth.controller.js";

const authRouter = express.Router()

authRouter.post("/signup", signUp)
authRouter.post("/signin", signIn)
authRouter.post("/send-otp", sendOtp)
authRouter.post("/verify-otp", verifyOtp)
authRouter.post("/reset-password", resetPassword)
authRouter.get("/signout", signOut)

export default authRouter