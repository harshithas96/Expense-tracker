const express = require("express")
const {userSignUp, userLogin, userLogout, resetPassword, viewAllExpenses} = require("../controller/user")

const userRouter = express.Router()

userRouter.post("/signup",userSignUp)

userRouter.post("/login", userLogin)

userRouter.post("/logout", userLogout)

userRouter.post("/resetpassword", resetPassword)

userRouter.get("/view",viewAllExpenses)

module.exports = userRouter;