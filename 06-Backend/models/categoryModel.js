const mongoose = require('mongoose') // importing mongoose module

const categorySchema = new mongoose.Schema({
    categoryName: {
        type: String, 
        required: true,
        trim: true
    }
}, {timestamps: true})

module.exports = mongoose.model('Category', categorySchema) // exporting the Category model based on the categorySchema

// _id -> 16 or 24 character unique identifier for each document in the collection, type: ObjectId
// timestamp -> createdAt and updatedAt fields are automatically added to the document by mongoose, type: Date