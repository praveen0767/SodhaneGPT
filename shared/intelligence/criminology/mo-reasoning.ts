export class MOResoning {
  /**
   * Translates raw incident categorical data into a criminological MO Signature.
   */
  static extractSignature(incident: any) {
    let signature = 'General Opportunistic';
    let description = 'Unstructured incident with no clear specialized pattern.';

    if (incident.crimeType === 'Cyber Fraud' && incident.severity >= 4) {
      signature = 'Organized Digital Syndication';
      description = 'Highly structured execution suggesting distributed network coordination (e.g. phishing rings or OTP farming).';
    } else if (incident.crimeType === 'Vehicle Theft' && incident.env?.landUse === 'residential' && new Date(incident.date).getHours() >= 1) {
      signature = 'Night-Time Residential Predation';
      description = 'Targeting of low-guardianship vehicles in residential zones during optimal sleep hours.';
    } else if (incident.crimeType === 'Assault' && incident.env?.landUse === 'commercial') {
      signature = 'Commercial Zone Confrontation';
      description = 'Physical confrontation located in high-traffic or nightlife-adjacent commercial zones.';
    }

    return {
      signatureId: signature.toUpperCase().replace(/\s+/g, '_'),
      title: signature,
      description
    };
  }
}
