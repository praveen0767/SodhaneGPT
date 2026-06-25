export class RiskEngine {
  static computeDistrictRisk(districtId: string, incidents: any[], socioProfile: any) {
    return 75.5; // Mock score
  }
  static computeSuspectRisk(suspectId: string, connectedIncidents: any[]) {
    return 88.0; // Mock score
  }
}
