const CategoryModel = require('../models/categoryModel')

// CRUD operations for Category

// Create a new category
exports.addCategory = async (req, res) => {
    let categoryExists = await CategoryModel.findOne({categoryName: req.body.categoryName})

    if(categoryExists){
        return res.error(400).json({error: "Category already exists"})
    }

    // let categoryToAdd = await CategoryModel.create({
    //     categoryName: req.body.categoryName
    // })

    let categoryToAdd = new CategoryModel({categoryName: req.body.categoryName})
    categoryToAdd = await categoryToAdd.save

    if(!categoryToAdd){
        // return error
        return res.status(400).json({error: "Something wend wrong"})
    }

    res.send({"message": "category added", "category": categoryToAdd})
}

// Get all categories
exports.getAllCategories = async (req, res) => {
    let categories = await CategoryModel.find()
    if(!categories){
        return res.status(400).json({error: "No categories found"})
    }
    res.json({categories})
}

// Get category details
exports.getCategoryDetails = async (req, res) => {
    let category = await CategoryModel.findById(req.params.id)

    if(!category){
        return res.status(400).json({error: "Something went wrong"})
    }
    res.send(category)
}

// Update category
exports.updateCategory = async(req, res) => {
    let categoryToUpdate = await CategoryModel.findByIdAndUpdate(req.params.id, {
        categoryName: req.body.categoryName
    }, {new: true})

    // let categoryToUpdate = await CategoryModel.findById(req.params.id)

    // if(!categoryToUpdate){
    //     return res.status(400).json({error: "Category not found"})
    // }

    // categoryToUpdate.categoryName = req.body.categoryName
    // categoryToUpdate = await categoryToUpdate.save()

    res.send({"message": "Category updated", "category": categoryToUpdate})
}

// Delete category
exports.deleteCategory = async (req, res) => {
    CategoryModel.findByIdAndDelete(req.params.id)
        .then((deletedCategory) => {
            if(!deletedCategory){
                return res.status(400).json({error: "Category not found"})
            }
            else{
                res.send({"message": "category deleted", "deleted category": deletedCategory})
            }
        })
        .catch((err) => res.status(400).json({error: err}))
}

// request -
// body -> data is passed using body of a form or JSON payload in the request body. This is typically used for creating or updating resources on the server.
// params -> data is passed as part of the URL path. This is often used for identifying specific resources, such as retrieving or deleting a resource by its ID.
// query -> data is passed as query parameters in the URL. This is commonly used for filtering, sorting, or searching resources on the server.

// response -
// send -> sends a response to the client with the specified data. It can be used to send JSON, HTML, or other types of responses.
// json -> sends a JSON response to the client. It automatically sets the Content-Type header to application/json and serializes the provided data into JSON format.


// CRUD

// C - Model.create(object) -> to insert a new document into the collection

// R - retrieve documents from the collection using
    // find() -> to retrieve all documents from the collection
    // findOne() -> to retrieve a single document that matches the specified criteria
    // find(FilterObject) -> to retrieve documents that match the specified filter criteria
    // findOne(FilterObject) -> to retrieve a single document that matches the specified filter criteria
    // findById(id) -> to retrieve a single document by its unique identifier (_id)

// U - update documents in the collection using
    // findByIdAndUpdate(id, newDataObj, {options}) -> to update a single document by its unique identifier (_id) with the new data provided in newDataObj. The options parameter can be used to specify additional options for the update operation, such as returning the updated document or running validation.

// D - delete documents from the collection using
    // findByIdAndDelete(id) -> to delete a single document by its unique identifier (_id)