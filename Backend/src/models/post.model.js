import mongoose from 'mongoose';

const postSchema = mongoose.Schema({
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    mediaType: {
        type: String,
        enum: ["image","video"],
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
    ]

},{
    timestamps: true
})

const postModel = mongoose.model("posts", postSchema)

export default postModel