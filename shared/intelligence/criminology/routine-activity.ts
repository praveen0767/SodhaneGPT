export interface EnvironmentInput {
  landUse: 'commercial' | 'residential' | 'industrial' | 'transit' | 'mixed';
  density: 'high' | 'medium' | 'low';
}

export class RoutineActivityTheory {
  /**
   * Models crime based on Target Suitability and Guardian Coverage.
   */
  static evaluate(incidentDate: string, env: EnvironmentInput) {
    const dt = new Date(incidentDate);
    const hour = dt.getHours();

    // 1. Guardian Coverage
    // High at day in commercial/transit, low at night. High in residential at night.
    let guardianCoverage = 50; // Base 0-100
    const isNight = hour >= 23 || hour <= 5;

    if (env.landUse === 'commercial' || env.landUse === 'industrial') {
      guardianCoverage = isNight ? 10 : 80;
    } else if (env.landUse === 'residential') {
      guardianCoverage = isNight ? 70 : 40; // People sleep at home, out during day
    } else if (env.landUse === 'transit') {
      guardianCoverage = isNight ? 20 : 90;
    }

    // 2. Target Suitability (Exposure Risk)
    let vulnerabilityScore = 50;
    if (env.density === 'high') vulnerabilityScore += 20;
    if (env.landUse === 'commercial' && !isNight) vulnerabilityScore += 10; // Lots of targets

    // 3. Explanation
    let explanation = '';
    if (guardianCoverage < 30) {
      explanation = `Incident occurred during a low-guardianship window (${isNight ? 'late night' : 'daytime'}) in a ${env.landUse} zone.`;
    } else if (vulnerabilityScore > 60) {
      explanation = `High target exposure due to high-density ${env.landUse} environment overrides natural guardianship.`;
    } else {
      explanation = `Routine activity parameters are nominal; incident does not explicitly fit a low-guardian profile.`;
    }

    return {
      vulnerabilityScore,
      guardianCoverage,
      isNight,
      explanation
    };
  }
}
