const { Cashfree } = require("cashfree-pg");


   Cashfree.ID = process.env.CASHFREE_CLIENTID,
   Cashfree.Secret=process.env.CASHFREE_SECRET,

module.exports = { Cashfree };