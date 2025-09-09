const IP = process.argv[2];
const PORT = process.argv[3];

console.log(`ws://${IP}:${PORT}`)

const ws = new WebSocket(`ws://${IP}:${PORT}`);

ws.onmessage = (e) =>{
    console.log(e)
	sensor = JSON.parse(e.data);
    console.log('Sensor:', sensor.Gravity);


}
