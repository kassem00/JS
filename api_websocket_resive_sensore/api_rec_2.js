const WebSocket = require('ws');

// Replace with your Termux device's IP address
const ws = new WebSocket('ws://192.168.1.2:12889');

ws.on('open', () => {
    console.log('Connected to WebSocket Sensor Server');
});

ws.on('message', (data) => {
    const message = data.toString();
//    console.log('Raw message:', message); // Debug raw data
    try {
        const json = JSON.parse(message);
	const BM = json['BMI160 Gyroscope'];
        console.log('Received sensor data:', JSON.stringify(BM));
    } catch (err) {
        console.error('Client JSON parse error:', message, 'Error:', err.message);
    }
});

ws.on('close', () => {
    console.log('Disconnected from server');
});

ws.on('error', (err) => {
    console.error('WebSocket error:', err.message);
});
