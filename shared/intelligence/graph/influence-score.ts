export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  relation: string;
}

export class InfluenceEngine {
  /**
   * Calculates network influence using Degree Centrality and basic Betweenness heuristics.
   */
  static calculateInfluence(targetEntityId: string, allEdges: GraphEdge[]) {
    // 1. Filter edges to the local network (edges directly or 1-hop away)
    // For a real DB, we assume the input edges are the subset of the graph related to this entity
    
    // Calculate degree (number of direct connections) for all nodes in this subgraph
    const degreeMap: Record<string, number> = {};
    const neighbors: Record<string, Set<string>> = {};

    allEdges.forEach(e => {
      degreeMap[e.source] = (degreeMap[e.source] || 0) + 1;
      degreeMap[e.target] = (degreeMap[e.target] || 0) + 1;
      
      if (!neighbors[e.source]) neighbors[e.source] = new Set();
      if (!neighbors[e.target]) neighbors[e.target] = new Set();
      
      neighbors[e.source].add(e.target);
      neighbors[e.target].add(e.source);
    });

    const targetDegree = degreeMap[targetEntityId] || 0;
    
    // If no connections, influence is 0
    if (targetDegree === 0) {
      return {
        entityId: targetEntityId,
        influenceScore: 0,
        centrality: 0,
        role: 'isolated',
        communityId: 'none',
        explanation: 'Entity has no known connections in the network graph.'
      };
    }

    // Basic heuristic for betweenness (Broker score)
    // Does this node connect two nodes that are not otherwise connected?
    let brokerPaths = 0;
    const targetNeighbors = Array.from(neighbors[targetEntityId] || []);
    
    for (let i = 0; i < targetNeighbors.length; i++) {
      for (let j = i + 1; j < targetNeighbors.length; j++) {
        const n1 = targetNeighbors[i];
        const n2 = targetNeighbors[j];
        if (!neighbors[n1].has(n2)) {
          brokerPaths++; // Target connects n1 and n2, but they don't connect directly
        }
      }
    }

    // Role classification
    let role = 'associate';
    if (targetDegree >= 5) role = 'hub';
    if (brokerPaths >= 3 && targetDegree < 5) role = 'broker';
    if (targetDegree >= 5 && brokerPaths >= 5) role = 'organizer';

    // Influence Score Formula (normalized to roughly 0-100)
    // Degree gets base points, broker paths act as multipliers
    let influenceScore = (targetDegree * 5) + (brokerPaths * 2);
    if (influenceScore > 100) influenceScore = 100;

    let explanation = '';
    if (role === 'hub') explanation = `Entity acts as a central hub, directly connecting to ${targetDegree} other entities.`;
    else if (role === 'broker') explanation = `Entity acts as a critical broker, bridging ${brokerPaths} otherwise disconnected entities.`;
    else if (role === 'organizer') explanation = `Entity is a highly influential organizer, managing direct links and bridging multiple sub-networks.`;
    else explanation = `Entity is a peripheral associate with ${targetDegree} direct connections.`;

    return {
      entityId: targetEntityId,
      influenceScore,
      centrality: targetDegree,
      role,
      communityId: 'c_01', // Placeholder for community detection
      explanation
    };
  }
}
