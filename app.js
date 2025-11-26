const express = require("express")
const connectDB = require("./config/db")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const userRouter = require("./routes/userRoute")
const expenseRouter  = require("./routes/expenseRoute")
const paymentRouter = require("./routes/paymentRoute")
require("dotenv").config()

const app = express()


app.use(cors())
app.use(express.json())
app.use(cookieParser())

app.use("/",userRouter)
app.use("/",expenseRouter)
app.use("/",paymentRouter)


connectDB().then(()=>{
    console.log("Database is connected successfully")
    app.listen(3000,()=>{
    console.log("Server listening on port 3000")
})
}).catch((err)=>{
    console.log("Database not connected", err)
})