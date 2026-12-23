import mongoose from 'mongoose';

const postSchema = mongoose.Schema({
    name: String
})

const postModel = mongoose.model("posts", postSchema)

export default postModel