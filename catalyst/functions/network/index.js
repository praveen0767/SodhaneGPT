const express = require('express');
const catalyst = require('zcatalyst-sdk-node');
const app = express();
app.use(express.json());

app.get('/server/network_api/network/:entityId', async (req, res) => {
  try {
    const catalystApp = catalyst.initialize(req);
    const zcql = catalystApp.zcql();
    const entityId = req.params.entityId;
    
    // In a real graph database, this is a traversal.
    // In Catalyst Data Store, we query the GraphEdge table where source or target is the entity
    let edges = [];
    try {
      const result = await zcql.executeZCQLQuery(`SELECT ROWID, Source, Target, Relation FROM GraphEdge WHERE Source = '${entityId}' OR Target = '${entityId}'`);
      edges = result.map(row => ({
        id: row.GraphEdge.ROWID,
        source: row.GraphEdge.Source,
        target: row.GraphEdge.Target,
        relation: row.GraphEdge.Relation
      }));
    } catch (e) {
      console.log('Error executing ZCQL for edges', e.message);
    }

    // Now gather nodes (this requires fetching the linked entities)
    // Simplified for serverless: we return the edges and let the client or a subsequent join fetch node details
    // For a demo-ready response, we map them directly
    const nodeIds = new Set();
    edges.forEach(e => { nodeIds.add(e.source); nodeIds.add(e.target); });
    if (nodeIds.size === 0) nodeIds.add(entityId);

    const nodes = Array.from(nodeIds).map(id => {
      // Very crude type inference for demo. In prod, you query the specific tables.
      let type = 'unknown';
      if (id.startsWith('s_')) type = 'suspect';
      if (id.startsWith('i_')) type = 'incident';
      if (id.startsWith('v_')) type = 'victim';
      return { data: { id, label: id, type } };
    });

    const cyEdges = edges.map(e => ({
      data: { source: e.source, target: e.target, relation: e.relation }
    }));

    res.json({ nodes, edges: cyEdges });
  } catch (err) {
    console.error('Catalyst SDK Error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = app;
