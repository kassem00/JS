import http from 'http';
import fs from 'fs/promises';
import url, { fileURLToPath } from 'url';
import path from 'path';


const PORT = process.env.PORT;
const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const users_array = [
  { id: 1, name: 'kassem' },
  { id: 2, name: 'ahmed' },
  { id: 3, name: 'ali' },
  { id: 4, name: 'nour' },
]

//logger middleware example 
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`)
  next();
}

const server = http.createServer(async (req, res) => {
  logger(req, res, () => {
    try {
      if (req.method === 'GET') {
        if (req.url === "/api/users/") {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(users_array));

        } else if (req.url.match(/api\/user\/[0-9]/)) {
          const id = req.url.split('/')[3];
          const user = users_array.find((users) => users.id === parseInt(id));
          if (user) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(user));//how this works
          }
          else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.setHeader =
              res, set
            res.end(JSON.stringify({
              Error: 'user Not Found',
            }));
          }
        } else {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            Error: 'user Not Found',
          }));
        }

      }

      if (req.method === 'POST') {
        if (req.url === '/api/users') {

        }
      }
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ Error: 'Internal Server Error' }));
      console.error('Error reading file:', error);
    }
  });

});


server.listen(PORT, "0.0.0.0", () => {
  console.log(`server listen on port ${PORT}`);
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.error('Address in use, retrying...');
    setTimeout(() => {
      server.close();
      server.listen(PORT, HOST);
    }, 1000);
  }
});