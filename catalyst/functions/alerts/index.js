const express = require('express');
const catalyst = require('zcatalyst-sdk-node');
const app = express();
app.use(express.json());

app.get('/server/alerts_api/alerts', async (req, res) => {
  try {
    const catalystApp = catalyst.initialize(req);
    const zcql = catalystApp.zcql();
    
    let result = [];
    try {
      // Order by created at descending
      const zcqlPromise = await zcql.executeZCQLQuery("SELECT ROWID, Title, Description, Severity, DistrictId, CreatedAt FROM Alert ORDER BY CreatedAt DESC LIMIT 10");
      result = zcqlPromise.map(row => ({
        id: row.Alert.ROWID,
        title: row.Alert.Title,
        description: row.Alert.Description,
        severity: row.Alert.Severity,
        districtId: row.Alert.DistrictId,
        createdAt: row.Alert.CreatedAt
      }));
    } catch (e) {
      console.log('Error executing ZCQL for alerts', e.message);
    }

    res.json({ status: 'success', data: result });
  } catch (err) {
    console.error('Catalyst SDK Error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = app;
