const User = require("../models/userModel")
const jwt = require("jsonwebtoken")

const userAuth = async(req,res,next)=>{

    try{
        const {token} = req.cookies

        if(!token){
           return res.status(401).send("Please login")
        }

        const decodeObj = await jwt.verify(token, process.env.TOKEN)

        const {_id} = decodeObj

        const user = await User.findById(_id)

        if(!user){
            throw new Error("User not found")
        }

        req.user = user;
        next();
    }
    catch(err){
        res.status(400).send("Error",+err.message)
    }
}

module.exports = {
    userAuth
}