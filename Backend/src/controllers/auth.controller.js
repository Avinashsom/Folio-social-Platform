import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import genToken from "../config/token.js";
import { sendEmail } from "../config/mail.js";

export const signUp = async (req, res) => {
    try {
        const { name, userName, email, password } = req.body;
        const findByEmail = await User.findOne({ email: email });

        if (findByEmail) {
            return res.status(400).json({ message: "Email already exist" });
        }

        const findByUserName = await User.findOne({ userName: userName });

        if (findByUserName) {
            return res.status(400).json({ message: "Username already exist" })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            userName,
            email,
            password: hashedPassword
        })

        const token = await genToken(newUser._id);

        res.cookie("token", token, { httpOnly: true, maxAge: 10 * 365 * 24 * 60 * 60 * 1000, secure: false, sameSite: "Strict" });

        return res.status(201).json(newUser);


    } catch (error) {
        console.error("Signup error:", error);

        return res.status(500).json({
            message: error.message || "Signup failed"
        });
    }

}


export const signIn = async (req, res) => {
    try {
        const { password, userName } = req.body;

        // Find user using the correct MongoDB field
        const user = await User.findOne({
            userName: userName,
        });

        if (!user) {
            return res.status(400).json({
                message: "User is not found",
            });
        }

        // Compare entered password with the stored hashed password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Password is Invalid!",
            });
        }

        const token = await genToken(user._id);

        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 10 * 365 * 24 * 60 * 60 * 1000,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
        });

        return res.status(200).json({
            message: "User logged in successfully",
            user: {
                _id: user._id,
                name: user.name,
                userName: user.userName,
                email: user.email,
            },
        });
    } catch (error) {
        console.error("Signin error:", error);

        return res.status(500).json({
            message: "Sign in failed",
        });
    }
};
export const signOut = async (req, res) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({ message: "User logged out successfully" });
    } catch (error) {
        return res.status(500).json({ message: `Sign out error ${error}` });
    }
}


export const sendOtp = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // OTP valid for 10 minutes

        user.resetOtp = otp;
        user.resetOtpExpiry = otpExpiry;
        await user.save();

        // Send OTP via email
        await sendEmail(email, otp);

        return res.status(200).json({ message: "OTP sent successfully" });
    } catch (error) {
        return res.status(500).json({ message: `Error sending OTP ${error}` });
    }
};


export const verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({
                message: "Email and OTP are required",
            });
        }

        const user = await User.findOne({ email: email.trim() });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        if (!user.resetOtp || !user.resetOtpExpiry) {
            return res.status(400).json({
                message: "OTP not found. Please request a new OTP",
            });
        }

        if (user.resetOtp !== String(otp)) {
            return res.status(400).json({
                message: "Invalid OTP",
            });
        }

        if (new Date(user.resetOtpExpiry).getTime() <= Date.now()) {
            return res.status(400).json({
                message: "OTP has expired. Please request a new OTP",
            });
        }

        user.resetOtp = undefined;
        user.resetOtpExpiry = undefined;
        user.isOtpVerified = true;

        await user.save();

        return res.status(200).json({
            message: "OTP verified successfully",
        });

    } catch (error) {
        console.error("Verify OTP error:", error);

        return res.status(500).json({
            message: "Error verifying OTP",
        });
    }
};


export const resetPassword = async (req, res) => {
    try {
        const { email, newPassword } = req.body;

        if (!email || !newPassword) {
            return res.status(400).json({
                message: "Email and new password are required",
            });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters",
            });
        }

        const user = await User.findOne({
            email: email.trim(),
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        if (!user.isOtpVerified) {
            return res.status(400).json({
                message: "OTP verification required. Please verify your OTP again",
            });
        }

        user.password = await bcrypt.hash(newPassword, 10);
        user.isOtpVerified = false;

        await user.save();

        return res.status(200).json({
            message: "Password reset successfully",
        });

    } catch (error) {
        console.error("Reset password error:", error);

        return res.status(500).json({
            message: "Error resetting password",
        });
    }
};
