const express = require('express');
const app = express();

app.get('/api/risk-scores', (req, res) => {
  res.json({
    status: 'success',
    data: [
      { entityId: 'd_001', entityType: 'District', score: 88, factors: ['Spike in cyber fraud', 'High unemployment rate'] },
      { entityId: 's_001', entityType: 'Suspect', score: 85, factors: ['Multiple burglary connections'] }
    ]
  });
});

module.exports = app;
