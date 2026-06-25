import { calculateDistance } from './cluster-utils';

export class HotspotEngine {
  static detectClusters(incidents: any[], radiusKm: number) {
    // Simple mock DBSCAN-like grouping based on distance
    const clusters: any[] = [];
    const visited = new Set();

    incidents.forEach(inc => {
      if (visited.has(inc.id)) return;
      
      const neighbors = incidents.filter(other => 
        !visited.has(other.id) && 
        calculateDistance(inc.latitude, inc.longitude, other.latitude, other.longitude) <= radiusKm
      );

      if (neighbors.length >= 2) {
        neighbors.forEach(n => visited.add(n.id));
        const avgLat = neighbors.reduce((sum, n) => sum + n.latitude, 0) / neighbors.length;
        const avgLng = neighbors.reduce((sum, n) => sum + n.longitude, 0) / neighbors.length;
        
        // Find most common crime type in cluster
        const types = neighbors.map(n => n.crimeType);
        const topCrimeType = types.sort((a,b) => types.filter(v => v===a).length - types.filter(v => v===b).length).pop();

        clusters.push({
          id: `h_${inc.id}`,
          latitude: avgLat,
          longitude: avgLng,
          radius: radiusKm * 1000, // convert to meters for UI
          riskScore: neighbors.reduce((sum, n) => sum + (n.severity * 10), 0),
          topCrimeType,
          incidentIds: neighbors.map(n => n.id) // For deep linking!
        });
      }
    });

    return clusters;
  }
}
