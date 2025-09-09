/**
 * 
 * use will request ws://some-url
 * connection: upgrade
 * Upgrade: websocket 
 * 
 * 
 * server will agree send 101 switch protocols
 * tcp ip will stay open untill some one of two client or server dops off
 * the connection full duplex 
 * **/

const websocket = require("ws");

const server = new websocket.Server({ port: '8080' });


server.on('connection', (socket) => {
  socket.on('massage', (massage) => {
    socket.send(`radio that ! ${massage}`);
  })
})
