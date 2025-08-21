const http = require('http');
const server = http.createServer((req,res)=>{
    if(req.url==='/'){
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end('<h1>Welcome to the Home Page</h1>');
    } else if(req.url==='/about'){
        const data = [{name: 'John Doe', age: 30}, {name: 'Jane Smith', age: 25}];
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(JSON.stringify(data));
    } else if(req.url==='/contact'){
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end('<h1>Contact Us</h1>');
    } else {
        res.writeHead(404, {'Content-Type': 'text/html'});
        res.end('<h1>404 Not Found</h1>');
    }
});
server.listen(3000, () => {
    console.log('Server is running on port 3000');
});

let obj = {
    status: 'success',
    data: [{name: 'John Doe', age: 30}, {name: 'Jane Smith', age: 25}]
}