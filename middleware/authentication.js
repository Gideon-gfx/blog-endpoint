//get access and verify token
const jwt = require("jsonwebtoken");

const auth = async(req, res, next) => {
    const authHeader = req.headers.authorization;
    //Bearer token - is a common way to send tokens
    if(!authHeader || !authHeader.startWith("Bearer ")) {
        return res.status(401).json({ success: false, msg: "Auth failed" });
    }
    //isolate the token
    const token = authHeader.split(" ")[1];
    try {
        const payLoad = jwt.verify(token, process.env.jwt_secret);
        req.user = {userId: payLoad.userId, name: payLoad.name};
        next();
    } catch (error) {
        return res.status(401).json({ success: false, msg: "Auth failed" });
    }
}

module.exports = auth;