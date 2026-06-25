const express = require('express');
const app = express();
app.use(express.json());

app.post('/api/entity-resolution/match', (req, res) => {
  const { name, contactNumber } = req.body;
  res.json({
    status: 'success',
    data: [
      { id: 's_001', name: 'John Doe', matchConfidence: 0.95, knownAliases: ['Jon', 'Johnny'] }
    ]
  });
});

module.exports = app;
