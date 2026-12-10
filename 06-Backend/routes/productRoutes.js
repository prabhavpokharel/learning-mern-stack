// const express = require('express')
// const router = express.Router()

const { addProduct, getAllProducts, getProductDetails, getProductsByCategory, updateProduct, deleteProduct } = require('../controllers/productController')
const upload = require('../utils/fileUpload')

// Alternative one liner
const router = require('express').Router()

router.post('/addproduct', upload.single('product_image'), addProduct)
router.get('/getallproducts', getAllProducts)
router.get('/getproductdetails/:id', getProductDetails)
router.get('/getproductsbycategory/:categoryID', getProductsByCategory)
router.put('/updateProduct/:id', upload.single('product_image'), updateProduct)
router.delete('/deleteProduct/:id', deleteProduct)

module.exports = router