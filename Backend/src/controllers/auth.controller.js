import User from "../models/user.model";
import bcrypt from "bcryptjs";

export const Signup = async (req, res) => {
    try {
        const { name, email, password, userName } = req.body;
        const findByEmail = await User.findOne(email);

        if (findByEmail) {
            return res.status(400).json({ message: "Email alerady exist" });
        }

        const findByUserName = await User.findOne(userName);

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
        res.status(500).json({ message: `Signup error  ${error}` });
    }

} 
