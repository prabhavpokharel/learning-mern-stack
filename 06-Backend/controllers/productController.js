const ProductModel = require('../models/productModel')
const fs = require('fs')

// Add product
exports.addProduct = async (req, res) => {
    if(!req.file){
        return res.status(400).json({ error: "Please upload an image" })
    }

    let productToAdd = await ProductModel.create({
        product_name: req.body.product_name,
        product_description: req.body.product_description,
        product_price: req.body.product_price,
        count_in_stock: req.body.count_in_stock,
        product_image: req.file?.path,
        category: req.body.category
    })

    if(!productToAdd){
        return res.status(400).json({error: "Something went wrong"})
    }
    res.send({
        message: "Product added successfully",
        product: productToAdd
    })
}

// Get all products
exports.getAllProducts = async (req, res) => {
    let products = await ProductModel.find().populate('category', 'categoryName')
    if(!products){
        return res.status(400).json({error: "Something went wrong"})
    }
    res.send(products)
}

// Get product details
exports.getProductDetails = async (req, res) => {
    let product = await ProductModel.findById(req.params.id).populate('category', 'categoryName')
    if(!product){
        return res.status(400).json({error: "Something went wrong"})
    }
    res.send(product)
}

// Get products by category
exports.getProductsByCategory = async (req, res) => {
    let products = await ProductModel.find({ category: req.params.categoryId })
    if(!products) {
        return res.status(400).json({ error: "Something wend wrong " })
    }
    res.send(products)
}

// Update product
exports.updateProduct = async (req, res) => {
    // let productToUpdate = await ProductModel.findByIdAndUpdate(req.params.id, {
    //     product_name: req.body.product_name,
    //     product_description: req.body.product_description,
    //     product_price: req.body.product_price,
    //     count_in_stock: req.body.count_in_stock,
    //     category: req.body.category,
    //     rating: req.body.rating
    // }, { new: true })
    // if(!productToUpdate){
    //     return res.status(400).json({error: "Something went wrong"})
    // }
    // res.send(productToUpdate)

    let productToUpdate = await ProductModel.findById(req.params.id)
    if(req.file){
        if(fs.existsSync(productToUpdate.product_image)){
            fs.unlinkSync(productToUpdate.product_image)
        }
        productToUpdate.product_image = req.file.path
    }

    productToUpdate.product_name = req.body.product_name || productToUpdate.product_name
    productToUpdate.product_description = req.body.product_description || productToUpdate.product_description

    productToUpdate.product_price = req.body.product_price || productToUpdate.product_price
    productToUpdate.count_in_stock = req.body.count_in_stock || productToUpdate.count_in_stock
    productToUpdate.category = req.body.category || productToUpdate.category
    productToUpdate.rating = req.body.rating || productToUpdate.rating

    productToUpdate = await productToUpdate.save()
    if(!productToUpdate){
        return res.status(400).json({error: "something went wrong"})
    }

    res.send({"message": "product updated", "product": productToUpdate})
}

// Delete product
exports.deleteProduct = async (req, res) => {
    let productToDelete = await ProductModel.findByIdAndDelete(req.params.id)
    if(!productToDelete){
        return res.status(400).json({error: "Something went wrong"})
    }
    else {
        if(fs.DirectoryExistsSync(productToDelete.product_image)){
            fs.unlinkSync(productToDelete.product_image)
        }
        res.send({message: "Product deleted successfully"})
    }
}