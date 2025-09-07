const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  let filePath = req.url === '/' ? 'index.html' : req.url;
  
  // Handle query parameters
  if (filePath.includes('?')) {
    filePath = filePath.split('?')[0];
  }
  
  // Add leading slash if missing
  if (!filePath.startsWith('/')) {
    filePath = '/' + filePath;
  }
  
  // Remove leading slash for file system path
  filePath = filePath.substring(1);
  
  // Default to index.html if requesting directory
  if (filePath === '' || filePath.endsWith('/')) {
    filePath = filePath + 'index.html';
  }
  
  // Resolve the full file path
  filePath = path.resolve(filePath);
  
  // Security check to prevent directory traversal
  const rootDir = path.resolve('.');
  if (!filePath.startsWith(rootDir)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  
  // Determine content type
  const extname = path.extname(filePath);
  let contentType = 'text/html';
  
  switch (extname) {
    case '.js':
      contentType = 'application/javascript';
      break;
    case '.css':
      contentType = 'text/css';
      break;
    case '.json':
      contentType = 'application/json';
      break;
    case '.png':
      contentType = 'image/png';
      break;
    case '.jpg':
    case '.jpeg':
      contentType = 'image/jpeg';
      break;
    case '.svg':
      contentType = 'image/svg+xml';
      break;
    case '.ico':
      contentType = 'image/x-icon';
      break;
  }
  
  // Read and serve the file
  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        // File not found
        res.writeHead(404);
        res.end('Not Found');
      } else {
        // Server error
        res.writeHead(500);
        res.end('Server Error');
      }
    } else {
      // Success
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
});

const PORT = process.env.PORT || 8080;

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
  console.log('Press Ctrl+C to stop the server');
});