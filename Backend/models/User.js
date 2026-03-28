const mongoose = require('mongoose');

const repaymentHistorySchema = new mongoose.Schema({
    loan_id: String,
    status: String,
    amount: Number,
    date: {type: Date, default: Date.now()}
})

const userSchema = new mongoose.Schema({
    user_id: { type: String, required: true, unique: true },
    income: { type: Number, required: true },
    savings: { type: Number, require: true },
    repaymentHistory: [repaymentHistorySchema]
})

module.exports = mongoose.model("User", userSchema)