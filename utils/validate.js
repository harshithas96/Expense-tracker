const validator = require("validator")

const validateSignUpData = (req) =>{

    const {name, emailId, password} = req.body;
    if(!name){
        throw new Error("Invalid name")
    }
    else if(!validator.isEmail(emailId)){
        throw new Error("EmailId is not valid")
    }
    else if(!validator.isStrongPassword(password)){
        throw new Error("Please enter strong password")
    }
}


module.exports = {
    validateSignUpData
}