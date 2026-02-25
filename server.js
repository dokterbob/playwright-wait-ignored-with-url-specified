// Minimal HTTP server that returns "Hello World", logs incoming requests,
// counts elapsed seconds to stdout, and delays the startup message by 5 seconds.
const http = require('http');

const PORT = 7432;

let count = 0;
setInterval(() => {
  console.log(`${++count}`);
}, 1000);

http.createServer((req, res) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello World\n');
}).listen(PORT, () => {
  setTimeout(() => {
    console.log(`Server running at http://localhost:${PORT}/`);
  }, 5000);
});
