const express = require('express');
const app = express();
app.use(express.json());

app.post('/api/upload', (req, res) => {
  // Simulate handling file upload via Catalyst Stratus
  res.json({
    status: 'success',
    message: 'File uploaded and processing started.',
    fileId: 'file_' + Date.now()
  });
});

module.exports = app;
