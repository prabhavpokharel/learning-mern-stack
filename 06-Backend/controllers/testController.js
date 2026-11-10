exports.testFunction = (request, response) => {
    response.send({"message": 'Hello World!'})
}

exports.secondFunction = (request, response) => {
    response.send({"message": 'Hello Thereee!'})
}

// module.exports -> default export

// response.send(data) -> sends the data as a response to the client
// response.json({"KEY": "VALUE"}) -> sends the data as a JSON response to the client