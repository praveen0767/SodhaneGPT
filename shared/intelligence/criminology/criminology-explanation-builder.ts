import { RoutineActivityTheory } from './routine-activity';
import { RepeatVictimization } from './repeat-victimization';
import { MOResoning } from './mo-reasoning';

export class CriminologyExplanationBuilder {
  /**
   * Generates the final synthesized brief for the UI.
   */
  static buildExplanation(incident: any, allIncidents: any[]) {
    // Default environment if missing in mock
    const env = incident.env || { landUse: 'commercial', density: 'high' };

    const routine = RoutineActivityTheory.evaluate(incident.date, env);
    const repeat = RepeatVictimization.evaluate(incident.id, allIncidents);
    const mo = MOResoning.extractSignature({ ...incident, env });

    let summary = `Criminological Profile: ${mo.title}. `;
    
    // Stitch Routine Activity
    if (routine.guardianCoverage < 40) {
      summary += `Vulnerability is elevated due to weak guardianship (${routine.isNight ? 'night-time' : 'low-traffic'} in a ${env.landUse} zone). `;
    }

    // Stitch Repeat Victimization
    if (repeat.isRepeat) {
      summary += `CRITICAL: This location exhibits a confirmed repeat-victimization contagion pattern with ${repeat.priorCount} recent similar events. `;
    } else if (repeat.nearRepeatRisk) {
      summary += `WARNING: Near-repeat risk elevated. Spatial proximity to recent similar events detected. `;
    }

    return {
      routineActivity: routine,
      repeatVictimization: repeat,
      moSignature: mo,
      narrative: summary.trim()
    };
  }
}
