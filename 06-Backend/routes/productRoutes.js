// const express = require('express')
// const router = express.Router()

const { addProduct, getAllProducts, getProductDetails, getProductsByCategory, updateProduct, deleteProduct } = require('../controllers/productController')

// Alternative one liner
const router = require('express').Router()

router.post('/addproduct', addProduct)
router.get('/getallproducts', getAllProducts)
router.get('/getproductdetails/:id', getProductDetails)
router.get('/getproductsbycategory/:categoryID', getProductsByCategory)
router.get('/updateProduct/:id', updateProduct)
router.delete('/deleteProduct/:id', deleteProduct)

module.exports = router