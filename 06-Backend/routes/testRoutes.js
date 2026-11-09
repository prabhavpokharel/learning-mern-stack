const express = require('express')
const { testFunction, secondFunction } = require('../controllers/testController')
const router = express.Router()

router.get('/', testFunction)
router.get('/hi', secondFunction)

module.exports = router