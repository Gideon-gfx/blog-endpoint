const User = require('../models/auth');
const register = async (req, res) => {
    try {
        const user = await User.create(req.body)
            res.status(201).json({ success: true, user })
        
    } catch (error) {
        res.send({ error });
    }
}
const login = async (req, res) => {
    
    //get info from user
    const { email, password } = req.body;
    if (!email || !password) {
        return res
        .status(400).json({ success: false, message: "Please provide email and password" });
    }
    //check if user has registered
    const userExist = await User.findOne({email});
    if (!userExist) {
        return res.status(400).json({ success: false, message: "User does not exist" });
    }
    //check if password is correct
    const authenticated = await userExist.comparePassword(password)
    if (!authenticated) {
         return res.status(400)
         .json({ success: false, msg: "Incorrect password" });
    }
    //generate token
    const token = userExist.generateToken();
    try {
        res.status(200).json({
             success: true, 
             user: {name: userExist.name, email: userExist.email},
         token,
        })
    } catch (error) {
        res.json({ error})
    }
};



module.exports = {
    register,
    login
};