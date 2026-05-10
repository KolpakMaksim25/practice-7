const http = require('http');
const fs = require('fs').promises;

const port = process.argv[2];

const server = http.createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/error-handling') {

    try {
      const chunks = [];

      for await (const chunk of req) {
        chunks.push(chunk);
      }

      const body = Buffer.concat(chunks).toString('utf8');

      let files;

      try {
        files = JSON.parse(body);
      } catch {
        res.writeHead(400);
        return res.end('Bad Request');
      }

      if (!Array.isArray(files)) {
        res.writeHead(400);
        return res.end('Bad Request');
      }

      const results = await Promise.allSettled(
        files.map(f => fs.readFile(f, 'utf8'))
      );

      const successes = [];
      const failures = [];

      results.forEach((r, i) => {
        if (r.status === 'fulfilled') {
          successes.push(r.value.trim());
        } else {
          failures.push(files[i]);
        }
      });

      res.writeHead(200, {
        'Content-Type': 'application/json'
      });

      res.end(JSON.stringify({
        successes,
        failures,
        total: files.length
      }));

    } catch (err) {
      res.writeHead(400);
      res.end('Bad Request');
    }

  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(port);