const Blog = require("../models/blog")
//Create a blog
const createBlog = async (req, res) => {
    res.send("Create a blog");
}
//get all blogs for a user
const getBlogs = async (req, res) => {
    res.send("get all blog");
}
//get a single blog
const getBlog = async (req, res) => {
    res.send("get blog");
}
//update a blog
const updateeBlog = async (req, res) => {
    res.send("update blog");
}
//delete a blog
const deleteBlog = async (req, res) => {
    res.send("delete blog");
};

module.exports = {
    createBlog,
    getBlogs,
    getBlog,
    updateeBlog,
    deleteBlog
} 