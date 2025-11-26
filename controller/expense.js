const Expenses = require("../models/expenseModel")
const User = require("../models/userModel")

const addExpenseDetails = async(req,res)=>{
    try{

        const userId = req.user._id
        const user = await User.findById(userId)

        if(!user){
            return res.status(404).json({message: "User not found"})
        }

        const {expenseAmount, description, category} = req.body

        
        const expense = await new Expenses({
            userId,
            expenseAmount,
            description,
            category
        })

        await expense.save()
        res.status(201).send("Expense Added")
    }
    catch(err){
        res.status(400).send("Error",+err.message)
    }
}

const getExpenseDetails = async(req,res)=>{
    try{
    
       const loggedInUser = req.user._id
    
       const expense = await Expenses.find({userId: loggedInUser})

       res.status(200).send(expense)
    }
    catch(err){
        res.status(400).json({message:Error, data: err})
    }
}

const updateExpenseDetails = async(req,res)=>{
    try{

        const userId = req.user._id
        const expenseId = req.params.id

        const {expenseAmount, description, category} = req.body

        const updates = {};
            if (expenseAmount) 
                updates.expenseAmount = expenseAmount;

            if (description) 
                updates.description = description;

            if (category) 
                updates.category = category;

        const expense = await Expenses.findOneAndUpdate(
            {_id: expenseId, userId: userId},
            {$set: updates},
            {new: true}
        )

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.status(200).json({
      message: "Expense updated",
      expense
    });
    }
    catch(err){
        res.status(400).send(err.message)
    }
}


const deteleExpenseDetails = async(req,res)=>{
    try{
        const userId = req.user._id
        const expenseId = req.params.id
        const deletedExpense = await Expenses.findOneAndDelete(
            {_id: expenseId, userId: userId}
        )
        
        if (!deletedExpense) {
            return res.status(404).json({ message: "Expense not found" });
        }

    res.status(200).json({
      message: "Expense deleted successfully",
      deletedExpense
    });
    }
    catch(err){
        res.status(400).send(err.message)
    }
}

module.exports = {
    addExpenseDetails,
    getExpenseDetails,
    updateExpenseDetails,
    deteleExpenseDetails
}