export const mockDb = {
  incidents: [
    { id: 'i_001', title: 'Vehicle Theft - Sedan', crimeType: 'Vehicle Theft', latitude: 12.9716, longitude: 77.5946, severity: 3, districtId: 'd_001', date: '2026-06-10T02:30:00Z', env: { landUse: 'residential', density: 'low' } },
    { id: 'i_002', title: 'Cyber Phishing Attack', crimeType: 'Cyber Fraud', latitude: 12.9720, longitude: 77.5950, severity: 4, districtId: 'd_001', date: '2026-06-12T09:15:00Z', env: { landUse: 'commercial', density: 'high' } },
    { id: 'i_003', title: 'Armed Robbery', crimeType: 'Assault', latitude: 12.3051, longitude: 76.6416, severity: 5, districtId: 'd_002', date: '2026-06-15T22:45:00Z', env: { landUse: 'commercial', density: 'high' } },
    { id: 'i_004', title: 'OTP Fraud', crimeType: 'Cyber Fraud', latitude: 12.3060, longitude: 76.6420, severity: 3, districtId: 'd_002', date: '2026-06-16T11:00:00Z', env: { landUse: 'residential', density: 'medium' } },
    { id: 'i_005', title: 'ATM Skimming', crimeType: 'Cyber Fraud', latitude: 12.3065, longitude: 76.6430, severity: 4, districtId: 'd_002', date: '2026-06-18T23:30:00Z', env: { landUse: 'commercial', density: 'high' } },
    // Near repeat of i_003
    { id: 'i_006', title: 'Armed Robbery (Similar)', crimeType: 'Assault', latitude: 12.3055, longitude: 76.6410, severity: 5, districtId: 'd_002', date: '2026-06-20T23:10:00Z', env: { landUse: 'commercial', density: 'high' } },
  ],
  suspects: [
    { id: 's_001', name: 'Ravi Kumar', alias: 'Billa', threatLevel: 'High' },
    { id: 's_002', name: 'Unknown Network Actor', threatLevel: 'Medium' }
  ],
  graphEdges: [
    { id: 'e_1', source: 's_001', target: 'i_003', relation: 'Identified at scene' },
    { id: 'e_2', source: 's_001', target: 'i_006', relation: 'Matched MO' },
    { id: 'e_3', source: 's_002', target: 'i_004', relation: 'IP Address Link' },
    { id: 'e_4', source: 's_002', target: 'i_005', relation: 'IP Address Link' },
    { id: 'e_5', source: 's_001', target: 's_002', relation: 'Shared Financial Account' }, // Makes s_001 a broker/hub
    { id: 'e_6', source: 'v_001', target: 'i_003', relation: 'Stolen Vehicle' },
    { id: 'e_7', source: 'v_001', target: 'i_001', relation: 'Identified Vehicle' }
  ],
  districts: [
    { id: 'd_001', name: 'Bangalore Urban' },
    { id: 'd_002', name: 'Mysore' }
  ],
  socioEconomic: [
    { districtId: 'd_001', unemploymentRate: 5.2, literacyRate: 88, urbanizationIndex: 95, commercialDensity: 'high' },
    { districtId: 'd_002', unemploymentRate: 8.5, literacyRate: 81, urbanizationIndex: 75, commercialDensity: 'medium' } 
  ],
  alerts: [
    { id: 'a_001', title: 'Spike in Cyber Fraud', description: 'Anomaly detected: Cyber fraud incidents exceeded 30-day baseline in Mysore district.', severity: 'High', districtId: 'd_002', createdAt: '2026-06-19T08:00:00Z' }
  ]
};
