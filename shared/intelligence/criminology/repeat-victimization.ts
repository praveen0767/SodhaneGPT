export class RepeatVictimization {
  /**
   * Detects if an incident is part of a repeat or near-repeat chain.
   * Assumes input is a list of chronologically sorted incidents in the same hotspot/district.
   */
  static evaluate(targetIncidentId: string, contextIncidents: any[]) {
    const target = contextIncidents.find(i => i.id === targetIncidentId);
    if (!target) return { isRepeat: false, nearRepeatRisk: false, explanation: "Target not found in context." };

    const MS_IN_DAY = 1000 * 60 * 60 * 24;
    const targetTime = new Date(target.date).getTime();

    // Look for previous incidents within exactly the same zone and timeframe (e.g. 7 days)
    const recentSimilar = contextIncidents.filter(i => {
      if (i.id === targetIncidentId) return false;
      const t = new Date(i.date).getTime();
      const daysDiff = (targetTime - t) / MS_IN_DAY;
      
      return (
        daysDiff > 0 && daysDiff <= 14 && // Within 14 days prior
        i.crimeType === target.crimeType && // Same MO
        this.haversineDistance(target.latitude, target.longitude, i.latitude, i.longitude) < 0.5 // Within 500m
      );
    });

    const isRepeat = recentSimilar.length >= 2; // Strong repeat cluster
    const nearRepeatRisk = recentSimilar.length === 1;

    let explanation = '';
    if (isRepeat) {
      explanation = `Significant Repeat Victimization pattern: ${recentSimilar.length} prior similar incidents within 500m in the preceding 14 days.`;
    } else if (nearRepeatRisk) {
      explanation = `Near-Repeat Alert: A similar incident occurred nearby recently. Heightened risk of contagion.`;
    } else {
      explanation = `No immediate temporal-spatial repeat sequence detected.`;
    }

    return {
      isRepeat,
      nearRepeatRisk,
      priorCount: recentSimilar.length,
      explanation
    };
  }

  private static haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }
}
