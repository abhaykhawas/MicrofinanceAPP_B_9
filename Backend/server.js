const express = require('express')
const dotenv = require('dotenv')
const connectDB = require('./config/db')

const userRoute = require('./routes/userRoute')
const loanRoute = require('./routes/loanRoute')


dotenv.config()
const app = express()
app.use(express.json())

connectDB()

app.use("/api/user", userRoute);
app.use("/api/loan", loanRoute)

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`)
})