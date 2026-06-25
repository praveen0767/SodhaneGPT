import { CrimeDNAEngine, IncidentInput } from './crime-dna';

export class SimilarityEngine {
  /**
   * Calculates cosine similarity between two vectors
   */
  static cosineSimilarity(v1: number[], v2: number[]): number {
    let dotProduct = 0;
    let norm1 = 0;
    let norm2 = 0;
    
    for (let i = 0; i < v1.length; i++) {
      dotProduct += v1[i] * v2[i];
      norm1 += v1[i] * v1[i];
      norm2 += v2[i] * v2[i];
    }
    
    if (norm1 === 0 || norm2 === 0) return 0;
    return dotProduct / (Math.sqrt(norm1) * Math.sqrt(norm2));
  }

  /**
   * Finds the top N similar incidents for a given target incident.
   */
  static findSimilar(target: IncidentInput, allIncidents: IncidentInput[], limit: number = 3) {
    const targetVector = CrimeDNAEngine.generateFingerprint(target);
    
    const scored = allIncidents
      .filter(inc => inc.id !== target.id)
      .map(inc => {
        const v = CrimeDNAEngine.generateFingerprint(inc);
        const score = this.cosineSimilarity(targetVector, v);
        return {
          id: inc.id,
          score,
          explanation: CrimeDNAEngine.getExplanation(targetVector, v, score, target, inc),
          incident: inc
        };
      })
      .filter(match => match.score > 0.75); // Threshold for structural similarity

    // Sort descending
    scored.sort((a, b) => b.score - a.score);
    
    return {
      incidentId: target.id,
      fingerprint: targetVector,
      similarityMatches: scored.slice(0, limit)
    };
  }
}
