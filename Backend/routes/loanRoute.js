const express= require('express')
const { assessLoanController } = require('../controllers/loanController')
const router = express.Router()

router.post("/assess", assessLoanController)

module.exports = router