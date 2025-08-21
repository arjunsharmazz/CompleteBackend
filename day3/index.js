// const http = require('http');
// const link = "https://arogyamapidatacheck.onrender.com/api/products?page=1&limit=100";
// const fetch = require('node-fetch');
// const server = http.createServer((req, res) => {
//     if (req.url== '/about') {
//         res.writeHead(404, { 'Content-Type': 'text/plain' });
//         res.end('Not Found\n');
//         return;
//     }   
// }); 
// server.listen(3000, () => {
//   console.log('Server running at http://localhost:3000/');
// });


//2nd fectch example using native fetch
// const http = require('http');

// const link = "https://arogyamapidatacheck.onrender.com/api/products?page=1&limit=100";

// const server = http.createServer(async (req, res) => {
//   if (req.url === '/products') {
//     try {
//       const response = await fetch(link);  // native fetch
//       const data = await response.json();

//       res.writeHead(200, { 'Content-Type': 'application/json' });
//       res.end(JSON.stringify(data));
//     } catch (err) {
//       res.writeHead(500, { 'Content-Type': 'text/plain' });
//       res.end('Error fetching data');
//     }
//     return;
//   }

//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   res.end('Hello! Try /products\n');
// });

// server.listen(3000, () => {
//   console.log('Server running at http://localhost:3000/');
// });




//3rd fetch example using our methode

const http = require('http');
const link = "https://arogyamapidatacheck.onrender.com/api/products?page=1&limit=100";
const server = http.createServer(async (req, res) => {
    if(req.url==='/products') {
      try {
        const data = await fetch(link)
        res.end(JSON.stringify(await data.json()));
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Error fetching data');
      }
        return;
    }
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello! Try /products plesas\n');
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});