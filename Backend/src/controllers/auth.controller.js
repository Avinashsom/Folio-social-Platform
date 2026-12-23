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


export const signIn = async (req, res) => {

    try {
        const { password, username } = req.body

        const user = await User.findOne({ username })

        if (!user) {
            return res.status(400).json({
                message: "User is not found"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(400).json({
                message: "Password is Invalid!"
            })
        }

        const token = await getToken(user._id)

        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 10 * 365 * 24 * 60 * 60 * 1000,
            secure: false,
            sameSite: "Strict"
        })

        return res.status(200).json({
            message: "user logged IN",
            user
        })
    } catch (error) {
        return res.status(500).json({
            message: "sign In error"
        })
    }
}


export const signOut = async (req, res) => {

}

