import mongoose from "mongoose";

const loopSchema = new mongoose.Schema({

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    media: {
        type: String,
        required: true
    },
    caption: {
        type: String
    },
    likes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "users"
        }
    ],
    comments: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "users"
        }
    ],
    loops: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "users"
        }
    ]
    
}, {
    timestamps: true
})

const loopModel = mongoose.model("loops", loopSchema)

export default loopModel;