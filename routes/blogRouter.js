const router = require("express").Router();
const {createBlog,
    getBlogs,
    getBlog,
    updateeBlog,
    deleteBlog} = require("../controller/blog");

    router.route("/").post(createBlog).get(getBlogs);
    router.route("/:id").get(getBlog).patch(updateeBlog).delete(deleteBlog);


module.exports = router;