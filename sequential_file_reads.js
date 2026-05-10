const http = require('http');
const fs = require('fs/promises');

const PORT = process.argv[2] || 3000;

async function handleSequential(req, res) {
  if (req.method !== 'GET') {
    res.writeHead(405);
    return res.end();
  }

  if (req.url !== '/sequential') {
    res.writeHead(404);
    return res.end();
  }

  const start = Date.now();

  try {
    const a = (await fs.readFile('a.txt', 'utf-8')).trim();
    const b = (await fs.readFile('b.txt', 'utf-8')).trim();
    const c = (await fs.readFile('c.txt', 'utf-8')).trim();

    const combined = a + b + c;
    const elapsedMs = Date.now() - start;

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ combined, elapsedMs }));
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Server error');
  }
}

const server = http.createServer((req, res) => {
  handleSequential(req, res);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});