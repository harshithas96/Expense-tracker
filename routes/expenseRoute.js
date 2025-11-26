const express = require("express")
const {addExpenseDetails, getExpenseDetails, updateExpenseDetails, deteleExpenseDetails} = require("../controller/expense")
const {userAuth} = require("../controller/auth")

const expenseRouter = express.Router()

expenseRouter.post("/addDetails", userAuth ,addExpenseDetails)
expenseRouter.get("/getDetails", userAuth, getExpenseDetails)
expenseRouter.patch("/updateDetails/:id", userAuth, updateExpenseDetails)
expenseRouter.delete("/delete/:id",userAuth,deteleExpenseDetails)

module.exports =  expenseRouter
