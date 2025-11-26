const express = require("express")
const {userAuth} = require("../controller/auth")
const createPayment = require("../controller/payment")

const paymentRouter = express.Router()

paymentRouter.post("/payment/create",userAuth,createPayment)

module.exports = paymentRouter