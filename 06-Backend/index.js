const express = require('express') // importing express module
require('dotenv').config() // importing dotenv module to use environment variables
require('./db/connection') // importing the database connection module

const app = express()
// const port = 5000; // defining the port number
const port = process.env.PORT // defining the port number from environment variable

const testRoutes = require('./routes/testRoutes') // importing the testRoutes module
const categoryRoute = require('./routes/categoryRoutes')
const productRoute = require('./routes/productRoutes')
const userRoute = require('./routes/userRoutes')

app.use(express.json())

app.use(testRoutes) // using the testRoutes module for the root path
// app.use(categoryRoute)
app.use('/category' , categoryRoute)
app.use('/product', productRoute)
app.use('/api/user', userRoute)

app.listen(port, () => {
    console.log(`Server is running on port ${port}`); // logging the server status
});