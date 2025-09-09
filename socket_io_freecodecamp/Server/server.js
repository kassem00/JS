const { Socket } = require('dgram');
const { createServer } = require('http');
const { Server } = require('socket.io');

const httpServer = createServer();
const socket = new Server(httpServer, {});

socket.io('connection', () => {
  console.log(socket);
});


httpServer.listen(3000, () => {
  console.log('server work on port 3000');
});
