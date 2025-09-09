import http from 'http';
import { exit } from 'process';

const PORT = process.argv[2];

if (process.argv.length < 3) {
  console.log("USAGE: ./simple_server <PORT: number>");
  exit(1);
}


const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    data: 'Hello World!',
  }));
});


server.listen(PORT, () => {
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