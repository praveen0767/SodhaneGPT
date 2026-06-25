export class DistrictContext {
  static evaluate(districtId: string, socioData: any[]) {
    const profile = socioData.find(s => s.districtId === districtId);
    if (!profile) return { riskMultiplier: 1.0, signals: [], missing: true };

    let riskMultiplier = 1.0;
    const signals: string[] = [];

    // Unemployment Risk Association
    if (profile.unemploymentRate > 7.0) {
      riskMultiplier += 0.15;
      signals.push("High localized unemployment rate indicates increased systemic baseline risk for property/acquisitive crimes.");
    }

    // Urbanization & Density Exposure
    if (profile.urbanizationIndex > 80) {
      riskMultiplier += 0.10;
      signals.push("High urbanization density drives volume by increasing target exposure and anonymity for offenders.");
    }

    // Transience / Migration (using literacy as a proxy in our limited mock data if needed, or assume a static flag)
    if (profile.commercialDensity === 'high') {
      riskMultiplier += 0.05;
      signals.push("High commercial footprint attracts daytime transient populations, elevating routine activity risk vectors.");
    }

    return {
      riskMultiplier,
      signals,
      profile
    };
  }
}
