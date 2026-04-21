// Importing the http module to create a server
const http = require('http');

// Creating the server and defining the request handler
const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');        //Setting the content type of the response to plain text
    res.end('<h1>Hello, World</h1>');         //Sending a response back to the client
    console.log(req)
});

const PORT = 3000;      //Choosing the port number on which to run the server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);        //An indication that the server is running
});