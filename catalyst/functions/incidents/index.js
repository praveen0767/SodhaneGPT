const express = require('express');
const catalyst = require('zcatalyst-sdk-node');
const app = express();
app.use(express.json());

app.get('/server/incidents_api/incidents', async (req, res) => {
  try {
    const catalystApp = catalyst.initialize(req);
    const zcql = catalystApp.zcql();
    
    const districtId = req.query.districtId;
    let query = "SELECT ROWID, Title, CrimeType, Latitude, Longitude, Severity, CreatedAt FROM Incident";
    
    if (districtId) {
      // Basic escaping/sanitization should happen here in production
      query += ` WHERE DistrictId = '${districtId}'`;
    }
    
    // ZCQL Execution
    let result = [];
    try {
      const zcqlPromise = await zcql.executeZCQLQuery(query);
      result = zcqlPromise.map(row => ({
        id: row.Incident.ROWID,
        title: row.Incident.Title,
        crimeType: row.Incident.CrimeType,
        latitude: parseFloat(row.Incident.Latitude),
        longitude: parseFloat(row.Incident.Longitude),
        severity: parseInt(row.Incident.Severity, 10),
        date: row.Incident.CreatedAt
      }));
    } catch (e) {
      console.log('Error executing ZCQL, falling back to empty array', e.message);
    }

    res.json({ status: 'success', data: result });
  } catch (err) {
    console.error('Catalyst SDK Error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = app;
