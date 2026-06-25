const express = require('express');
const app = express();
app.use(express.json());

app.post('/api/copilot/query', (req, res) => {
  const { query } = req.body;
  
  // Mock QuickML / LLM response
  if (query.toLowerCase().includes("spike in mysore")) {
    res.json({
      answer: "Based on the latest data, the 12% spike in Mysore is primarily driven by a localized increase in two-wheeler thefts during late-night hours (1 AM - 4 AM).",
      sources: ["i_044", "i_045", "mo_003"]
    });
  } else {
    res.json({
      answer: "I found 24 records matching your query. Would you like me to summarize them?",
      sources: []
    });
  }
});

module.exports = app;
