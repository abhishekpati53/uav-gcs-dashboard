const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Server State: Simulated UAV MAVLink Telemetry
let telemetryState = {
  latitude: 28.6139,
  longitude: 77.2090,
  altitude: 145.2,
  relativeAlt: 120.5,
  groundSpeed: 18.4,
  airSpeed: 19.1,
  climbRate: 0.8,
  heading: 42.0,
  pitch: 3.2,
  roll: -1.8,
  yaw: 42.0,
  batteryPct: 84,
  batteryVoltage: 22.8,
  batteryCurrent: 14.5,
  cellVoltage: 3.80,
  rssi: 94,
  satellites: 18,
  hdop: 0.8,
  mode: 'GUIDED',
  isArmed: true,
  flightTime: 425
};

let waypoints = [
  { id: 1, lat: 28.6139, lng: 77.2090, alt: 100, label: 'TAKEOFF / HOME' },
  { id: 2, lat: 28.6185, lng: 77.2140, alt: 130, label: 'WAYPOINT 1 (Recon)' },
  { id: 3, lat: 28.6220, lng: 77.2110, alt: 150, label: 'WAYPOINT 2 (Patrol)' },
  { id: 4, lat: 28.6190, lng: 77.2030, alt: 140, label: 'WAYPOINT 3 (Surveillance)' }
];

let alerts = [
  { id: 1, type: 'INFO', time: new Date().toLocaleTimeString(), message: 'Express & WebSocket backend online (Port 5000).' },
  { id: 2, type: 'SUCCESS', time: new Date().toLocaleTimeString(), message: 'MAVLink packet ingestion pipeline initialized.' }
];

// Root Landing Route
app.get('/', (req, res) => {
  res.send(`
    <div style="font-family: sans-serif; padding: 40px; background: #060913; color: #00f0ff; min-height: 100vh;">
      <h2>🛰️ AeroDefense GCS Backend Server (Port 5000)</h2>
      <p style="color: #fff;">The WebSocket & REST API backend server is running successfully!</p>
      <p>To view the visual Ground Control Dashboard UI, open:</p>
      <a href="http://localhost:5173" style="font-size: 1.2rem; color: #00ff66; font-weight: bold;">👉 http://localhost:5173</a>
    </div>
  `);
});

// HTTP REST Endpoints
app.get('/api/health', (req, res) => {
  res.json({ status: 'ONLINE', service: 'AeroDefense Telemetry Server', port: PORT });
});

app.get('/api/telemetry', (req, res) => {
  res.json(telemetryState);
});

app.get('/api/waypoints', (req, res) => {
  res.json(waypoints);
});

app.post('/api/waypoints', (req, res) => {
  const newWp = req.body;
  waypoints.push({ ...newWp, id: Date.now() });
  res.status(201).json({ message: 'Waypoint added', waypoints });
});

app.post('/api/command', (req, res) => {
  const { command, payload } = req.body;
  if (command === 'ARM') telemetryState.isArmed = true;
  if (command === 'DISARM') telemetryState.isArmed = false;
  if (command === 'MODE') telemetryState.mode = payload;
  if (command === 'RTL') {
    telemetryState.mode = 'RTL';
    alerts.unshift({ id: Date.now(), type: 'CRITICAL', time: new Date().toLocaleTimeString(), message: 'RTL Command executed via REST API' });
  }

  broadcast({ type: 'STATE_UPDATE', telemetry: telemetryState, alerts });
  res.json({ success: true, telemetry: telemetryState });
});

// Create HTTP & WebSocket Server
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

function broadcast(data) {
  const jsonStr = JSON.stringify(data);
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(jsonStr);
    }
  });
}

// 10 Hz Telemetry Generator Loop
setInterval(() => {
  telemetryState.pitch = parseFloat((Math.sin(Date.now() / 800) * 4.2).toFixed(1));
  telemetryState.roll = parseFloat((Math.cos(Date.now() / 600) * 3.1).toFixed(1));
  telemetryState.batteryPct = Math.max(1, parseFloat((telemetryState.batteryPct - 0.005).toFixed(2)));
  telemetryState.flightTime += 1;

  broadcast({ type: 'TELEMETRY_PACKET', telemetry: telemetryState });
}, 200);

wss.on('connection', (ws) => {
  console.log('Client connected to UAV WebSocket telemetry stream');
  ws.send(JSON.stringify({ type: 'INITIAL_STATE', telemetry: telemetryState, waypoints, alerts }));

  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message);
      if (data.type === 'COMMAND') {
        if (data.command === 'TOGGLE_ARM') telemetryState.isArmed = !telemetryState.isArmed;
        if (data.command === 'RTL') telemetryState.mode = 'RTL';
        broadcast({ type: 'STATE_UPDATE', telemetry: telemetryState });
      }
    } catch (e) {
      console.error('Invalid WS payload', e);
    }
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Telemetry Backend Server running on http://localhost:${PORT}`);
});
