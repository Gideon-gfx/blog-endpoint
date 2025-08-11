require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;
const mongoose = require("mongoose");
const router = require("./routes/router");
const auth = require("./middleware/authentication");
const blogRouter = require("./routes/blogRouter");



//middleware
app.use(express.json());

//routes
app.use("/api/v1", router);
// app.get("/test", auth, (req, res) => {
//     res.send("passed authentication");
// });
app.use("/api/v1/blog", auth, blogRouter);

const start = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}....`);
        });
    } catch (error) {
        console.log(error);
    }
    
}
start();