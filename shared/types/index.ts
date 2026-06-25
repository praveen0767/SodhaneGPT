export interface Incident {
  id: string;
  title: string;
  description: string;
  date: string;
  timeOfDay: string;
  crimeTypeId: string;
  districtId: string;
  policeStationId: string;
  latitude: number;
  longitude: number;
  modusOperandiId: string;
}

export interface Suspect {
  id: string;
  name: string;
  age: number;
  gender: string;
  contactNumber: string;
  address: string;
  riskScore?: number;
}

export interface Victim {
  id: string;
  name: string;
  age: number;
  gender: string;
  contactNumber: string;
}

export interface Location {
  id: string;
  latitude: number;
  longitude: number;
  type: string; // e.g., 'Residential', 'Commercial', 'Street'
  districtId: string;
}

export interface District {
  id: string;
  name: string;
  region: string;
  population: number;
}

export interface CrimeType {
  id: string;
  category: string;
  severityLevel: number;
}

export interface GraphEdge {
  id: string;
  sourceEntityId: string;
  targetEntityId: string;
  relationType: string;
}

export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
  districtId?: string;
}
