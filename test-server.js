console.log('Starting test server...');

const http = require('http');

const server = http.createServer((req, res) => {
  console.log('Request:', req.method, req.url);
  
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');
  
  if (req.url === '/api/health') {
    res.writeHead(200);
    res.end(JSON.stringify({ message: 'Server is running!', port: 5000 }));
  } else {
    res.writeHead(200);
    res.end(JSON.stringify({ message: 'OK' }));
  }
});

server.listen(5000, () => {
  console.log('Server running on port 5000');
});