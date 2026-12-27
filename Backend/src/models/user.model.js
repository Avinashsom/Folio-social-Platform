import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "name is required"],
    },
    userName: {
        type: String,
        required: [true, "userName is required"],
        unique: true
    },
    email: {
        type: String,
        required: [true, "email is required"],
        unique: true
    },
    password: {
        type: String,
        required: [true, "password is required"]
    },
    profileImage: {
        type: String
    },
    followers: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "users",
            required: true
        }
    ],
    following: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "users",
            required: true
        }
    ],
    posts: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "posts"
        }
    ],
    saved: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "posts"
        }
    ],
    loops: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "loops"
        }
    ],
    story: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "stories"
        }
    ],
    resetOtp: {
        type: String
    },
    resetOtpExpiry: {
        type: Date
    },
    idOtpVerified: {
        type: Boolean,
        default: false
    }

    
},{
    timestamps: true
})


const userModel = mongoose.model("users", userSchema)

export default userModel;