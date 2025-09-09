const phone_ip = '192.168.1.2'

const ws = new WebSocket(`ws://${phone_ip}:12889`);
ws.onmessage = (e) =>{
    sensor = JSON.parse(e.data);
    console.log('Sensor:', sensor.Gravity);
}
