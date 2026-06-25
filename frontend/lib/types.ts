export interface Incident {
  id: string;
  title: string;
  description: string;
  date: string;
  timeOfDay: string;
  crimeTypeId: string;
  districtId: string;
  policeStationId: string;
  locationId: string;
  status: string;
}

export interface Hotspot {
  id: string;
  latitude: number;
  longitude: number;
  radius: number;
  riskScore: number;
  topCrimeType: string;
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: string;
  districtId?: string;
  incidentId?: string;
  createdAt: string;
}

export interface RiskScore {
  entityId: string;
  entityType: string;
  score: number;
  factors: string[];
}
