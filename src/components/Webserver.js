// Import the built-in 'http' module
const http = require('http');

// Define hostname and port
const hostname = '127.0.0.1';
const port = 3000;

// Create the web server
const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');

  // Simple routing
  if (req.url === '/' || req.url === '/home') {
    res.end(`<h1>Welcome to Node.js Web Module Demo</h1><p>This is Home page.</p>`);
  } else if (req.url === '/about') {
    res.end(`<h1>About Page</h1><p>Using Node.js http module.</p>`);
  } else if (req.url === '/contact') {
    res.end(`<h1>Contact Page</h1><p>Email: demo@example.com</p>`);
  } else {
    res.statusCode = 404;
    res.end(`<h1>404 - Page Not Found</h1>`);
  }
});

// Start the server
server.listen(port, hostname, () => {
  console.log(`✅ Server running at http://${hostname}:${port}/`);
});
