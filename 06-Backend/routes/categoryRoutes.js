const express = require('express')
const { addCategory, getAllCategories, getCategoryDetails } = require('../controllers/categoryController')
const router = express.Router()

router.post('/addcategory', addCategory)
router.get('/getallcategories', getAllCategories)
router.get('/getcategorydetails/:id', getCategoryDetails)

module.exports = router