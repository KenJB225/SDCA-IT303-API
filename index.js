import { createServer } from 'node:http';
const hostname = '127.0.0.1'; //local host
const port = 3000;
const server = createServer((req, res) => { // handle request and response
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('BUHAY NG IT');
});
server.listen(port, hostname, () => {//on the process of running
  console.log(`Server running at http://${hostname}:${port}/`);
});