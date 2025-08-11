//title, description, tags, createdBy
const mongoose = require("mongoose");


const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Please provide a title for the blog"],
    },
    description: {
        type: String,
        required: [true, "Please provide a description for the blog"],
    },
    tags: {
        type: String,
        enum: ["Nature", "Livestyle", "Technology", "Sport"],
    },
    createdBy: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: [true, "Please provide a writer"],
    },
}, { timeStamps: true}
);

module.exports = mongoose.model("Blog", blogSchema);