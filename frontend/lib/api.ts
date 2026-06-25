import { mockDb } from './mock-db';
import { HotspotEngine } from '../../shared/intelligence/hotspot/hotspot-engine';
import { GraphBuilder } from '../../shared/intelligence/graph/graph-builder';
import { RiskEngine } from '../../shared/intelligence/risk/risk-engine';
import { SimilarityEngine } from '../../shared/intelligence/behavior/similarity-engine';
import { InfluenceEngine } from '../../shared/intelligence/graph/influence-score';
import { DistrictBriefEngine } from '../../shared/intelligence/risk/district-brief';
import { TimelineBuilder } from '../../shared/intelligence/timeline/timeline-builder';
import { CriminologyExplanationBuilder } from '../../shared/intelligence/criminology/criminology-explanation-builder';
import { DistrictContext } from '../../shared/intelligence/socio/district-context';

// Toggle this to false when you are running `catalyst serve` or deployed to live
const USE_MOCK = true;

const liveFetch = async (endpoint: string, options?: any) => {
  try {
    const res = await fetch(`/server${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers
      }
    });
    if (!res.ok) throw new Error(`API Error: ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(`[LIVE API ERROR] failed to fetch ${endpoint}:`, error);
    return null;
  }
};

const simulateFetch = async (endpoint: string, options?: any) => {
  console.log(`[MOCK API CALL] ${options?.method || 'GET'} /api${endpoint}`);
  await new Promise(resolve => setTimeout(resolve, 300)); // Simulate latency
  
  if (endpoint === '/dashboard_api/dashboard') {
    return {
      totalIncidents: mockDb.incidents.length, 
      trendPercentage: 12.5, 
      topCrimeTypes: [{ type: "Fraud", count: 3 }, { type: "Theft", count: 2 }], 
      activeAlerts: mockDb.alerts.length,
      trendData: [
        { name: 'Jan', incidents: 42 }, { name: 'Feb', incidents: 31 }, { name: 'Mar', incidents: 21 },
        { name: 'Apr', incidents: 29 }, { name: 'May', incidents: 19 }, { name: 'Jun', incidents: mockDb.incidents.length }
      ],
      districts: mockDb.districts.map(d => ({
        ...d,
        riskScore: RiskEngine.computeDistrictRisk(d.id, mockDb.incidents.filter(i => i.districtId === d.id), mockDb.socioEconomic.find(s => s.districtId === d.id))
      }))
    };
  }
  
  if (endpoint.startsWith('/incidents_api/incidents')) {
    const url = new URL(`http://mock${endpoint}`);
    const districtId = url.searchParams.get('districtId');
    const hotspotId = url.searchParams.get('hotspotId');
    
    let filtered = [...mockDb.incidents];
    if (districtId) filtered = filtered.filter(i => i.districtId === districtId);
    
    if (hotspotId) {
      const hotspots = HotspotEngine.detectClusters(mockDb.incidents, 5); 
      const targetHotspot = hotspots.find((h: any) => h.id === hotspotId);
      if (targetHotspot) {
        filtered = filtered.filter(i => targetHotspot.incidentIds.includes(i.id));
      } else {
        filtered = [];
      }
    }
    return { status: 'success', data: filtered };
  }

  if (endpoint.startsWith('/hotspots_api/hotspots')) {
    const url = new URL(`http://mock${endpoint}`);
    const districtId = url.searchParams.get('districtId');
    let incidents = mockDb.incidents;
    if (districtId) incidents = incidents.filter(i => i.districtId === districtId);
    
    const hotspots = HotspotEngine.detectClusters(incidents, 5);
    return { status: 'success', data: hotspots };
  }
  
  if (endpoint.startsWith('/alerts_api/alerts')) {
    return { status: 'success', data: mockDb.alerts };
  }
  
  if (endpoint.startsWith('/network_api/network')) {
    const entityId = endpoint.split('/')[3];
    const graphData = GraphBuilder.buildGraph(entityId, mockDb.graphEdges, mockDb.incidents, mockDb.suspects);
    return graphData;
  }
  
  if (endpoint === '/reports_api/weekly') {
    return { status: 'success', data: { title: 'Weekly Intelligence', generatedAt: new Date().toISOString(), summary: 'Crime rate up 12.5%. High risk detected in Mysore.', highlights: ['Mysore district flagged for cyber fraud.', 'Repeat offender Billa connected to new incidents.'] } };
  }
  
  if (endpoint === '/copilot_api/query') {
    return { answer: "Based on the intelligence core and mock data, the spike is primarily driven by a localized surge in Cyber Fraud (Phishing and OTP) incidents in the Mysore district. The anomaly engine flagged this as a 45% deviation from the 30-day baseline.", sources: ["a_001", "i_004", "i_005"] };
  }

  // Phase 4 Intelligence Endpoints
  if (endpoint.startsWith('/intelligence/dna')) {
    const incidentId = endpoint.split('/')[3];
    const target = mockDb.incidents.find(i => i.id === incidentId);
    if (!target) return { error: "Incident not found" };
    return SimilarityEngine.findSimilar(target, mockDb.incidents, 3);
  }

  if (endpoint.startsWith('/intelligence/influence')) {
    const entityId = endpoint.split('/')[3];
    return InfluenceEngine.calculateInfluence(entityId, mockDb.graphEdges);
  }

  if (endpoint.startsWith('/intelligence/brief')) {
    const districtId = endpoint.split('/')[3];
    const district = mockDb.districts.find(d => d.id === districtId);
    if (!district) return { error: "District not found" };
    const districtIncidents = mockDb.incidents.filter(i => i.districtId === districtId);
    return DistrictBriefEngine.generateBrief(district, districtIncidents, [], mockDb.socioEconomic);
  }

  if (endpoint.startsWith('/intelligence/timeline')) {
    const entityId = endpoint.split('/')[3];
    // Simple filter: incidents mapped directly via graphEdges
    const linkedIncidentIds = mockDb.graphEdges
      .filter(e => e.source === entityId || e.target === entityId)
      .map(e => e.source === entityId ? e.target : e.source);
    
    const relatedIncidents = mockDb.incidents.filter(i => linkedIncidentIds.includes(i.id) || i.id === entityId);
    return TimelineBuilder.buildEntityTimeline(entityId, relatedIncidents, mockDb.graphEdges);
  }

  if (endpoint.startsWith('/intelligence/criminology/incident')) {
    const incidentId = endpoint.split('/')[4];
    const target = mockDb.incidents.find(i => i.id === incidentId);
    if (!target) return { error: "Incident not found" };
    return CriminologyExplanationBuilder.buildExplanation(target, mockDb.incidents);
  }

  if (endpoint.startsWith('/intelligence/socio/district')) {
    const districtId = endpoint.split('/')[4];
    return DistrictContext.evaluate(districtId, mockDb.socioEconomic);
  }
  
  return null;
};

const executeFetch = USE_MOCK ? simulateFetch : liveFetch;

export const api = {
  getDashboardStats: () => executeFetch('/dashboard_api/dashboard'),
  getIncidents: (params?: { districtId?: string, hotspotId?: string }) => {
    let q = '';
    if (params?.districtId) q = `?districtId=${params.districtId}`;
    else if (params?.hotspotId) q = `?hotspotId=${params.hotspotId}`;
    return executeFetch(`/incidents_api/incidents${q}`);
  },
  getHotspots: (districtId?: string) => executeFetch(districtId ? `/hotspots_api/hotspots?districtId=${districtId}` : '/hotspots_api/hotspots'),
  getAlerts: () => executeFetch('/alerts_api/alerts'),
  getNetwork: (entityId: string) => executeFetch(`/network_api/network/${entityId}`),
  getWeeklyReport: () => executeFetch('/reports_api/weekly'),
  askCopilot: (query: string) => executeFetch('/copilot_api/query', { method: 'POST', body: JSON.stringify({ query }) }),
  getCrimeDNA: (incidentId: string) => executeFetch(`/intelligence/dna/${incidentId}`),
  getInfluence: (entityId: string) => executeFetch(`/intelligence/influence/${entityId}`),
  getDistrictBrief: (districtId: string) => executeFetch(`/intelligence/brief/${districtId}`),
  getTimeline: (entityId: string) => executeFetch(`/intelligence/timeline/${entityId}`),
  getCriminology: (incidentId: string) => executeFetch(`/intelligence/criminology/incident/${incidentId}`),
  getSocioContext: (districtId: string) => executeFetch(`/intelligence/socio/district/${districtId}`)
};
