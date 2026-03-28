const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema({
    user_id: { type: String, required: true },
    amount: Number,
    installments: Number,
    monthlyPayment: Number,
    status: { type: String, default: 'ongoing' },
    created_at: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Loan', loanSchema)