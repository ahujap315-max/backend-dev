const http = require('http');
const server = http.createServer(function(req , res){
    res.end("hello world"); 
});

server.listen(3000);
//program to create a server in js 