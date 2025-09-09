const phone_ip = '192.168.1.9'

const ws = new WebSocket(`ws://${phone_ip}:12345`);
ws.onmessage = e => console.log('Sensor:', JSON.parse(e.data));
