const express = require('express');
const app = express();

app.get('/api/similar-incidents/:incidentId', (req, res) => {
  const { incidentId } = req.params;
  // Mock data for similar incidents
  res.json({
    status: 'success',
    data: [
      { id: 'i_044', title: 'Two-wheeler Theft', similarityScore: 0.92, matchReason: 'Modus Operandi match (mo_003)' },
      { id: 'i_045', title: 'Bike Theft', similarityScore: 0.85, matchReason: 'Location and time proximity' }
    ]
  });
});

module.exports = app;
