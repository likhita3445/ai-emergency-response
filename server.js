const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors()); // Allows your frontend to talk to this backend
app.use(express.json()); // Allows parsing of JSON data from frontend
app.use(express.static(__dirname)); // Serves your static files (like index.html)

// In-Memory Database
let incidents = [
  { id: 1, name:'Highway Pileup',     loc:'NH-47 Bypass',            ago:'1m ago',  sev:'critical', lx:.40, ly:.50 },
  { id: 2, name:'Major Flooding',     loc:'Zone 4 — Indore South',   ago:'2m ago',  sev:'critical', lx:.38, ly:.62 },
  { id: 3, name:'Building Fire',      loc:'Industrial Area, Dewas',  ago:'8m ago',  sev:'critical', lx:.55, ly:.45 },
  { id: 4, name:'Road Accident',      loc:'NH-52 Ujjain Bypass',     ago:'14m ago', sev:'high',     lx:.45, ly:.35 },
  { id: 5, name:'Gas Leak',           loc:'Residential, Bhopal N.',  ago:'22m ago', sev:'critical', lx:.5,  ly:.28 },
  { id: 6, name:'Bridge Damage',      loc:'Narmada — Hoshangabad',   ago:'35m ago', sev:'high',     lx:.6,  ly:.58 }
];

// 1. GET Route: Fetch all incidents
app.get('/api/incidents', (req, res) => {
  res.json(incidents);
});

// 2. POST Route: Add a new incident
app.post('/api/incidents', (req, res) => {
  const newIncident = req.body;
  
  // Assign a unique ID and fake timestamp
  newIncident.id = Date.now();
  newIncident.ago = 'Just now';
  
  // Add to the top of our array
  incidents.unshift(newIncident);
  
  // Send the saved incident back to the frontend
  res.status(201).json(newIncident);
});

// Start the server (Used for local development)
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`SERS Backend running at http://localhost:${PORT}`);
});

// Export the app for Vercel
// This allows Vercel to "grab" your application and run it as a serverless function.
module.exports = app;