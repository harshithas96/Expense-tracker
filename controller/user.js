const User = require("../models/userModel")
const validateSignUpData = require("../utils/validate")
const bcrypt = require("bcrypt")
const Expense = require("../models/expenseModel")

const userSignUp = async(req,res)=>{

  try {
        validateSignUpData(req)

        const {name, emailId, password} = req.body

        const hashedPassword = await bcrypt.hash(password,10)

        const  user = new User({
        name,
        emailId,
        password : hashedPassword
        });


        const userData = await user.save();

        const token = await userData.getJWT()
        
        
        res.cookie("token", token, {
                expires: new Date(Date.now() + 8 * 3600000),
            });
        
        res.status(201).json({ message: "User added succesfully", data:userData });
    } catch (err) {
      res.status(400).send("ERROR : " + err.message);
    }
}

const userLogin = async(req,res)=>{

    try{
    const {emailId, password} = req.body

    const user = await User.findOne({emailId: emailId})

    if(!user){
        res.status(404).send("User not found")
    }

    const isPasswordValid = await user.validatePassword(password)

    if(isPasswordValid){
        const newToken = await user.getJWT()

        res.cookie("token", newToken, {
        expires: new Date(Date.now() + 8 * 3600000),
      });
    if(req.cookies.token){
        res.send("ALready logged in")
    }
    else{
    res.send("Login Successful")
    }
    }
    else{
        res.status(401).send("User not authorized")
    }
}
    catch(err){
        res.status(400).send("ERROR:"+err.message)
    }
}


const userLogout = async (req,res)=>{
 res.cookie("token", null, {
    expires: new Date(Date.now()),
  });
  res.send("Logout Successful!!");
}


const resetPassword = async(req,res)=>{
    try{
        const { emailId, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.updateOne({ emailId },{ password: hashedPassword });

        res.json({ message: "Password reset successful" });

}
    catch(err){
        res.status(400).send("ERROR",+err.message)
    }
}

const viewAllExpenses = async(req,res)=>{
    try{

        const page = parseInt(req.query.page) || 1;
        let limit = parseInt(req.query.limit) || 10;
        limit = limit > 50 ? 50 : limit;
        const skip = (page - 1) * limit;

        const data = await Expense.find().skip(skip).limit(limit)
        res.status(200).json({data})
    }
    catch(err){
       res.status(400).send("ERROR",+err.message) 
    }
}

module.exports = {
    userSignUp,
    userLogin,
    userLogout,
    resetPassword,
    viewAllExpenses
}