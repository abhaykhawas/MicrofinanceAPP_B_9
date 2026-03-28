const askGemini = require('../utils/geminiHelper');
const User = require('../models/User');
const Loan = require('../models/Loan');

const assessLoanController = async (req, res) => {
    
    try{
        const { user_id } = req.body;
        const user = await User.findOne({user_id})

        if(!user) return res.status(404).json({message: "User not found"});

        const prompt = `
        Assess microfinance loan eligibility
        income: ${user.income}
        saving: ${user.savings}
        repaymentHistory: ${user.repaymentHistory}

        Return a JSON with:
        eligible (true/false),
        riskLevel (low/medium/high),
        suggested_loan_amount,
        repaymentPlan with installments and monthlyPayment

        Only return JSON and nothing else
        `

        const aiResponse = await askGemini(prompt);

// console.log(aiResponse?.candidates?.[0]?.content?.parts?.[0]?.text)
        let text = aiResponse?.candidates?.[0]?.content?.parts?.[0]?.text|| "";

        let assessment = {}
        try{
            text = text.replace(/```json/g, "").replace(/```/g, "").trim()
            console.log(text)
            assessment = JSON.parse(text)
        }
        catch(e) {
            return res.status(500).json({
                error: e.message
            })
        }

        res.json(assessment)

    }
    catch(err) {
        res.status(500).json({ error: err.message })
    }
}


module.exports = {assessLoanController}