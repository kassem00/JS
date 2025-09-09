import path from 'path';
const express = require('express');

const app = express();
/**
 * clg > console.log()
 *  afn  () => {}
 */
app.use(express.static(path.join(__dirname, 'mellow')));

// app.method 

app.get('/', (reg, res) => {
  res.send('hello fat fuck');
})
app.get('/home', (reg, res) => {
  res.send(path.join(__dirname, 'mellow', 'index.html'));
})

app.get('/json', (reg, res) => {
  res.send({ massage: 'hello fat fuck' });
})


app.listen('5000', () => console.log('sereve is running port 5000'));