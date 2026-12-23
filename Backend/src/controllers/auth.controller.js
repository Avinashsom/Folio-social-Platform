import User from "../models/user.model";

export const Signup = async (req, res) => {
    try {
        const { username, email, password, userName } = req.body;
        const findByEmail = await User.findOne(email);

        if (findByEmail) {
            return res.status(400).json({ message: "Email alerady exist" });
        }

        const findByUserName = await User.findOne(username);




    } catch {

    }
}