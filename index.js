const express = require('express');
const path = require('path');
const app = express();

// Serve static files from /public
app.use(express.static(path.join(__dirname, 'public')));

// Home route — serves the BuildNode app
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Health check
app.get('/healthz', (req, res) => {
  res.json({ status: 'ok', app: 'BuildNode Kampala' });
});

// API placeholder — properties data
app.get('/api/properties', (req, res) => {
  res.json({
    total: 14,
    properties: [
      { id: 1, name: 'Nakasero Business Centre', district: 'Central', units: 12, occupied: 12, rent_ugx: 34000000 },
      { id: 2, name: 'Kololo Plaza', district: 'Kololo', units: 10, occupied: 9, rent_ugx: 28000000 },
      { id: 3, name: 'Ntinda Commercial Park', district: 'Ntinda', units: 8, occupied: 7, rent_ugx: 22000000 },
      { id: 4, name: 'Bugolobi Towers', district: 'Bugolobi', units: 6, occupied: 4, rent_ugx: 16000000 },
      { id: 5, name: 'Muyenga Hill Office', district: 'Muyenga', units: 4, occupied: 4, rent_ugx: 18000000 },
    ]
  });
});

// API placeholder — financials summary
app.get('/api/financials', (req, res) => {
  res.json({
    month: 'February 2026',
    revenue_ugx: 142000000,
    outstanding_ugx: 18000000,
    collection_rate: 0.89,
    expenses_ugx: 19800000,
    net_profit_ugx: 123600000
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`BuildNode running on port ${PORT}`));

module.exports = app;
