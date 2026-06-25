const express = require('express');
const catalyst = require('zcatalyst-sdk-node');
const app = express();
app.use(express.json());

// In production, you would import this from a shared TS build or compile it,
// but for the serverless function we implement the core logic here.
const detectClusters = (incidents, radiusKm) => {
  const clusters = [];
  const visited = new Set();
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
  };

  incidents.forEach(inc => {
    if (visited.has(inc.id)) return;
    const neighbors = incidents.filter(other => 
      !visited.has(other.id) && calculateDistance(inc.latitude, inc.longitude, other.latitude, other.longitude) <= radiusKm
    );
    if (neighbors.length >= 2) {
      neighbors.forEach(n => visited.add(n.id));
      const avgLat = neighbors.reduce((sum, n) => sum + n.latitude, 0) / neighbors.length;
      const avgLng = neighbors.reduce((sum, n) => sum + n.longitude, 0) / neighbors.length;
      
      const types = neighbors.map(n => n.crimeType);
      const topCrimeType = types.sort((a,b) => types.filter(v => v===a).length - types.filter(v => v===b).length).pop();

      clusters.push({
        id: `h_${inc.id}`,
        latitude: avgLat,
        longitude: avgLng,
        radius: radiusKm * 1000,
        riskScore: neighbors.reduce((sum, n) => sum + (n.severity * 10), 0),
        topCrimeType,
        incidentIds: neighbors.map(n => n.id)
      });
    }
  });
  return clusters;
};

app.get('/server/hotspots_api/hotspots', async (req, res) => {
  try {
    const catalystApp = catalyst.initialize(req);
    const zcql = catalystApp.zcql();
    
    let query = "SELECT ROWID, CrimeType, Latitude, Longitude, Severity FROM Incident";
    if (req.query.districtId) {
      query += ` WHERE DistrictId = '${req.query.districtId}'`;
    }
    
    let incidents = [];
    try {
      const result = await zcql.executeZCQLQuery(query);
      incidents = result.map(row => ({
        id: row.Incident.ROWID,
        crimeType: row.Incident.CrimeType,
        latitude: parseFloat(row.Incident.Latitude),
        longitude: parseFloat(row.Incident.Longitude),
        severity: parseInt(row.Incident.Severity, 10)
      }));
    } catch (e) {
      console.log('Error executing ZCQL', e);
    }

    const hotspots = detectClusters(incidents, 5); // 5km radius
    res.json({ status: 'success', data: hotspots });
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = app;
