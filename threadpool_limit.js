const http = require('http');
const crypto = require('crypto');

const port = process.argv[2];

function pbkdf2Async() {
  return new Promise((resolve, reject) => {
    crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', (err, derivedKey) => {
      if (err) reject(err);
      else resolve(derivedKey);
    });
  });
}

const server = http.createServer(async (req, res) => {

  if (req.method === 'GET' && req.url === '/threadpool-limit') {

    const start = Date.now();

    const tasks = Array.from({ length: 8 }, () => pbkdf2Async());

    await Promise.all(tasks);

    const durationMs = Date.now() - start;

    res.writeHead(200, {
      'Content-Type': 'application/json'
    });

    res.end(JSON.stringify({
      tasks: 8,
      durationMs
    }));

  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(port);