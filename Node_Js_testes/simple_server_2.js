import http from 'http';
import fs from 'fs/promises';
import url, { fileURLToPath } from 'url';
import path from 'path';


const PORT = process.env.PORT;
const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const server = http.createServer(async (req, res) => {
  console.log(req.url)
  try {
    if (req.method == 'GET') {
      let filePath;
      if (req.url === "/") {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          data: 'Hello World!',
        }));

      } else if (req.url === "/home") {//instractor try 
        filePath = path.join(__dirname, 'index.html');
        const data = await fs.readFile(filePath);
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);

      } else if (req.url === "/about") {// my try
        fs.readFile('index.html', (err, html) => {
          if (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ Error: 'Internal Server Error' }));
            console.error('Error reading file:', err);
            return;
          }
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(html);
        });
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          Error: 'Not found',
        }));
      }
    }
  } catch (error) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ Error: 'Internal Server Error' }));
    console.error('Error reading file:', error);
  }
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