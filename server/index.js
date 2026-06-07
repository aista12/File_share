const http = require('node:http');

const router = require('./router');
const { PORT } = require('./config');

function requestHandler(req, res) {
  const { method, url } = req;

  if (method === 'GET' && url === '/health') {
    res.writeHead(200, {
      'Content-Type': 'application/json',
    });

    return res.end(
      JSON.stringify({
        status: 'ok',
        version: '0.1.0',
        uptime: process.uptime(),
      })
    );
  }

  router(req, res);
}

const server = http.createServer(requestHandler);

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});