const express = require('express')
const { addOrUpdateUser, getUser } = require('../controllers/userController')
const router = express.Router()

router.post('/', addOrUpdateUser)
router.get('/:user_id', getUser)


module.exports = router