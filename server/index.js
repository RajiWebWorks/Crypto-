const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
  console.log('A new client connected!');
  ws.send(JSON.stringify({ type: 'welcome', message: 'WebSocket connection established!' }));
});

app.get('/', (req, res) => {
  res.send('Crypto Project Backend is running!');
});

// Binance WebSocket API URL for multiple streams
const BINANCE_WS_URL = 'wss://stream.binance.com:9443/stream?streams=btcusdt@depth@100ms/btcusdt@trade/ethusdt@depth@100ms/ethusdt@trade/xrpusdt@depth@100ms/xrpusdt@trade/ltcusdt@depth@100ms/ltcusdt@trade';

const binanceWs = new WebSocket(BINANCE_WS_URL);

binanceWs.on('open', () => {
  console.log('Connected to Binance WebSocket!');
});

binanceWs.on('message', (data) => {
  // Forward every Binance message to all connected frontend clients
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(data.toString());
    }
  });
});

binanceWs.on('close', () => {
  console.log('Binance WebSocket closed');
});

binanceWs.on('error', (err) => {
  console.error('Binance WebSocket error:', err);
});

server.listen(4000, () => {
  console.log('Server is listening on http://localhost:4000');
});
