const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    orderId:{
      type: Number,
      reuired: true
    },
    orderAmount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      required: true,
    },
    /*memberShipType:{
        type: String,
        required: true
    }*/
    },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);