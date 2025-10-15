const http = require('http');

console.log('Starting server...');

const server = http.createServer((req, res) => {
  console.log('Request received:', req.url);
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Server is running!' }));
});

server.listen(5000, 'localhost', () => {
  console.log('Server is running on http://localhost:5000');
});

server.on('error', (err) => {
  console.error('Server error:', err);
});










