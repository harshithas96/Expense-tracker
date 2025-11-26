const mongoose = require("mongoose")

const expenseSchema = new mongoose.Schema(
    {
        userId:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Users",
            required: true,
        },
        expenseAmount:{
            type: Number,
            required: true
        },

        description :{
            type: String,
            required: true,
            trim: true
        },
        category:{
            type: String,
            required: true,
            enum: ["Food", "Travel", "Shopping", "Bills", "Other"]
        }
    },
    {
        timestamps: true
    }
)

const Expenses = new mongoose.model("Expenses", expenseSchema)

module.exports = Expenses;