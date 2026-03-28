const User = require('../models/User')

const addOrUpdateUser = async (req, res) => {
    try{
        
        const { user_id, income, savings, repaymentHistory } = req.body;

        const user = await User.findOneAndUpdate(
            {user_id},
            {income, savings, repaymentHistory},
            { upsert: true, new:true }
        )

        res.json(user);
    }
    catch(err) {
        res.status(500).json({error: err.message})
    }
}

const getUser = async (req, res) => {
    try{
        const user = User.findOne({ user_id: req.params.user_id })
        if(!user) return res.status(404).json({ message: "User not found!!!" });

        res.status(200).json({user})
    }
    catch(err) {
        res.status(500).json({error: err.message})
    }
}

module.exports = { addOrUpdateUser, getUser }