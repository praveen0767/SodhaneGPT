export class GraphBuilder {
  static buildGraph(targetEntityId: string, edges: any[], incidents: any[], suspects: any[]) {
    // Basic traversal to find immediate neighborhood of targetEntityId
    const relatedEdges = edges.filter(e => e.source === targetEntityId || e.target === targetEntityId);
    
    // Get all unique node IDs in this localized subgraph
    const nodeIds = new Set<string>();
    relatedEdges.forEach(e => {
      nodeIds.add(e.source);
      nodeIds.add(e.target);
    });
    
    // If we didn't find any edges but the entity exists, just show the entity
    if (nodeIds.size === 0) nodeIds.add(targetEntityId);

    const cyNodes = Array.from(nodeIds).map(id => {
      const suspect = suspects.find(s => s.id === id);
      if (suspect) return { data: { id, label: suspect.name, type: 'suspect', risk: suspect.riskScore } };
      
      const incident = incidents.find(i => i.id === id);
      if (incident) return { data: { id, label: incident.title, type: 'incident' } };
      
      return { data: { id, label: id, type: 'unknown' } };
    });

    const cyEdges = relatedEdges.map(e => ({
      data: { source: e.source, target: e.target, relation: e.relation }
    }));

    return { nodes: cyNodes, edges: cyEdges };
  }
}
