exports.testFunction = (request, response) => {
    response.send({"message": 'Hello World!'})
}

exports.secondFunction = (request, response) => {
    response.send({"message": 'Hello Thereee!'})
}

// module.exports -> default export