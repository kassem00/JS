const phone_ip = '192.168.151.57'

const ws = new WebSocket(`ws://${phone_ip}:8080`);
ws.onmessage = e => console.log('Sensor:', JSON.parse(e.data));
