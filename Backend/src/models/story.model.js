import mongoose, { mongo } from "mongoose";

const storySchema = new mongoose.Schema({
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    mediaType: {
        type: String,
        enum: ["image", "video"],
        required: true
    },
    media: {
        type: String,
        required: true
    },
    viewers: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "users",
            required: true
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now(),
        expires: 86400
    }

},{
    timestamps: true
})


const storyModel = mongoose.model("stories", storySchema)

export default storyModel
