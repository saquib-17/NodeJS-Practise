const http = require('http');
const server = http.createServer((req, res) => {
    console.log(req.url);
    // console.log(req.method);
    response = "<h1>Response get Successfully..</h1>";

    res.setHeader("Content-Type", "text/html");
    res.end(response);
})

server.listen(3000)