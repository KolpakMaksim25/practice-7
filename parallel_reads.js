const http = require('http');
const fs = require('fs').promises;

const port = process.argv[2];

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/parallel') {
    const start = Date.now();

    try {
      const [a, b, c] = await Promise.all([
        fs.readFile('a.txt', 'utf8'),
        fs.readFile('b.txt', 'utf8'),
        fs.readFile('c.txt', 'utf8')
      ]);

      const combined =
        a.trim() +
        b.trim() +
        c.trim();

      const elapsedMs = Date.now() - start;

      res.writeHead(200, {
        'Content-Type': 'application/json'
      });

      res.end(JSON.stringify({
        combined,
        elapsedMs
      }));
    } catch (err) {
      res.statusCode = 500;
      res.end('Server error');
    }
  } else {
    res.statusCode = 404;
    res.end('Not found');
  }
});

server.listen(port);