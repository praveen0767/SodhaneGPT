export interface DistrictInput {
  id: string;
  name: string;
}

export interface SocioEconomicInput {
  districtId: string;
  unemploymentRate: number;
  literacyRate: number;
  urbanizationIndex: number;
  // ...
}

export class CorrelationEngine {
  static analyze(districtId: string, socioData: SocioEconomicInput[]) {
    const profile = socioData.find(s => s.districtId === districtId);
    if (!profile) return { riskMultiplier: 1.0, signals: [] };

    let multiplier = 1.0;
    const signals: string[] = [];

    if (profile.unemploymentRate > 8.0) {
      multiplier += 0.15;
      signals.push("High localized unemployment correlating with elevated property crime baselines.");
    }

    if (profile.urbanizationIndex > 80) {
      multiplier += 0.1;
      signals.push("High urbanization density aligning with organized cyber/financial fraud clusters.");
    }

    return { riskMultiplier: multiplier, signals };
  }
}

export class DistrictBriefEngine {
  static generateBrief(district: DistrictInput, recentIncidents: any[], previousIncidents: any[], socioData: SocioEconomicInput[]) {
    const currentCount = recentIncidents.length;
    const prevCount = previousIncidents.length;
    
    // Trend calculation
    let trendPercent = 0;
    if (prevCount > 0) {
      trendPercent = ((currentCount - prevCount) / prevCount) * 100;
    } else if (currentCount > 0) {
      trendPercent = 100;
    }

    // Base risk calculation based on incident severity
    const totalSeverity = recentIncidents.reduce((sum, inc) => sum + inc.severity, 0);
    let baseRisk = Math.min((totalSeverity / 50) * 100, 100);

    // Apply Socio-Economic context
    const socioContext = CorrelationEngine.analyze(district.id, socioData);
    let finalRiskScore = Math.min(baseRisk * socioContext.riskMultiplier, 100);

    // Determine Drivers
    const typeCounts: Record<string, number> = {};
    recentIncidents.forEach(inc => {
      typeCounts[inc.crimeType] = (typeCounts[inc.crimeType] || 0) + 1;
    });
    
    const sortedTypes = Object.entries(typeCounts).sort((a, b) => b[1] - a[1]);
    const drivers = sortedTypes.slice(0, 2).map(([type, _]) => `${type} is the primary growth driver.`);

    // Recommendations
    const recommendations: string[] = [];
    if (trendPercent > 10) recommendations.push("Deploy proactive patrols to emerging hotspot zones.");
    if (socioContext.signals.length > 0) recommendations.push("Cross-reference recent arrests with localized socio-economic indicators.");

    return {
      districtId: district.id,
      riskScore: finalRiskScore,
      trend: `${trendPercent > 0 ? '+' : ''}${trendPercent.toFixed(1)}% vs last period`,
      drivers,
      socioSignals: socioContext.signals,
      recommendations,
      explanation: `District Risk is ${finalRiskScore > 75 ? 'Critical' : finalRiskScore > 50 ? 'Elevated' : 'Stable'}. The trend is driven by a ${trendPercent.toFixed(1)}% volume change.`
    };
  }
}
