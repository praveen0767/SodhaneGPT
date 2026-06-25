export class TimelineBuilder {
  static buildEntityTimeline(entityId: string, incidents: any[], edges: any[]) {
    // Gather all incidents related to the entity
    // A more advanced DB query would JOIN GraphEdge and Incident.
    // For here, we assume we receive incidents that are mapped to the entity via edges.
    
    // Sort chronologically
    const sortedIncidents = [...incidents].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    const events = [];
    let escalationFlag = false;
    let previousSeverity = 0;
    
    for (const inc of sortedIncidents) {
      events.push({
        date: inc.date,
        type: 'Incident Association',
        description: `Linked to ${inc.crimeType} (Severity L${inc.severity})`
      });
      
      // Escalation logic: If severity jumps by >= 2 levels, or severity is consistently high
      if (previousSeverity > 0 && (inc.severity - previousSeverity) >= 2) {
        escalationFlag = true;
      }
      previousSeverity = inc.severity;
    }

    // Identify behavior changes (e.g. shift in MO)
    const behaviorChanges = [];
    if (sortedIncidents.length >= 2) {
      const firstHalfMO = sortedIncidents.slice(0, Math.floor(sortedIncidents.length / 2)).map(i => i.crimeType);
      const secondHalfMO = sortedIncidents.slice(Math.floor(sortedIncidents.length / 2)).map(i => i.crimeType);
      
      // Simple check for MO drift
      const firstSet = new Set(firstHalfMO);
      const secondSet = new Set(secondHalfMO);
      const newMOs = [...secondSet].filter(x => !firstSet.has(x));
      
      if (newMOs.length > 0) {
        behaviorChanges.push(`Entity shifted operational MO to include: ${newMOs.join(', ')}`);
      }
    }

    return {
      entityId,
      events,
      escalationFlag,
      behaviorChanges,
      explanation: escalationFlag 
        ? "Timeline indicates rapid severity escalation across chronological events." 
        : "Activity level is consistent with no major severity spikes."
    };
  }
}
