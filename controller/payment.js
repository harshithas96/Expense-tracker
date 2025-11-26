const Payment = require("../models/paymentModel")
const User = require("../models/userModel")
const {Cashfree} = require("../utils/cashfree")
const { membershipAmount } = require("../utils/constants");

const createPayment = async(req,res)=>{
    try{
        const {memberShipType} = req.body

        const createOrdersRequest = {
        
            order_id: "ORDER_" + Date.now(),
            order_amount: membershipAmount,
            order_currency: "INR"
        }
    

        const response = await Cashfree.PGCreateOrder("25-11-26",createOrdersRequest);
        console.log(response.data)
       
        const payment = await new Payment({
            userId: req.user._id,
            orderId: response.order_id,
            orderAmount: response.order_amount,
            currency: response.order_currency,
            //memberShipType: response.memberShipType
        })

        const savedPayment = await payment.save();
        res.json({ ...savedPayment.toJSON(), keyId: process.env.CASHFREE_CLIENTID });
    }

    catch(err){
    res.status(400).send("Error"+ err.message)
    }
}

module.exports = createPayment