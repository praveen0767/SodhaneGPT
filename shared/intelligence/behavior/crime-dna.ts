/**
 * CrimeDNA Engine
 * Extracts behavioral fingerprints from incident records.
 */

export interface IncidentInput {
  id: string;
  crimeType: string;
  severity: number;
  districtId: string;
  latitude: number;
  longitude: number;
  date: string; // ISO format
}

// Simple deterministic encoding for MO categories
const CATEGORY_MAP: Record<string, number> = {
  'Theft': 1,
  'Burglary': 2,
  'Cyber Fraud': 3,
  'Assault': 4,
  'Narcotics': 5,
  'Extortion': 6,
  'Vehicle Theft': 7,
  'Financial Fraud': 8
};

export class CrimeDNAEngine {
  /**
   * Generates a 6-dimensional behavioral vector (CrimeDNA fingerprint)
   * Dimensions:
   * 0: Normalized Crime Category
   * 1: Time of Day (0-1, normalized hour)
   * 2: Day of Week (0-1, normalized)
   * 3: Severity (0-1, normalized severity 1-5)
   * 4: Geospatial Context (pseudo-hash of lat/lng for rough density grouping)
   * 5: Weekend Flag (1 if weekend, 0 if weekday)
   */
  static generateFingerprint(incident: IncidentInput): number[] {
    const vector = new Array(6).fill(0);
    
    // Dim 0: Category
    const catCode = CATEGORY_MAP[incident.crimeType] || 0;
    vector[0] = catCode / 10.0; // Normalize 0-1
    
    // Time extraction
    const dt = new Date(incident.date);
    const hour = dt.getHours();
    const day = dt.getDay();
    
    // Dim 1: Time of Day
    vector[1] = hour / 24.0;
    
    // Dim 2: Day of Week
    vector[2] = day / 6.0;
    
    // Dim 3: Severity
    vector[3] = incident.severity / 5.0;
    
    // Dim 4: Geospatial Pseudo-bucket (e.g., combining first decimal places to cluster 10km radius approx)
    const latBucket = Math.round(incident.latitude * 10);
    const lngBucket = Math.round(incident.longitude * 10);
    vector[4] = ((latBucket + lngBucket) % 100) / 100.0;
    
    // Dim 5: Weekend Flag
    vector[5] = (day === 0 || day === 6) ? 1.0 : 0.0;
    
    return vector;
  }

  static getExplanation(v1: number[], v2: number[], score: number, inc1: IncidentInput, inc2: IncidentInput): string {
    if (score < 0.7) return "Low similarity.";
    
    let exp = `High similarity (${(score*100).toFixed(1)}%). `;
    if (inc1.crimeType === inc2.crimeType) {
      exp += `Both involve ${inc1.crimeType}. `;
    }
    
    const h1 = new Date(inc1.date).getHours();
    const h2 = new Date(inc2.date).getHours();
    if (Math.abs(h1 - h2) <= 2) {
      exp += "They occurred in the same operational time window. ";
    }
    
    if (v1[5] === v2[5] && v1[5] === 1) {
      exp += "Both are weekend incidents. ";
    }

    return exp;
  }
}
