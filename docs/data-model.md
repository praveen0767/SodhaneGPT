# Data Model (Phase 2)

The expanded data model includes 16 core entities mapped to Catalyst Data Store.

## Event Entities
- **Incident**: The core crime event.
- **CrimeType**: Standardized classifications.
- **ModusOperandi**: Patterns and methods of operation.
- **CrimePattern**: Discovered recurring patterns.

## People & Assets
- **Suspect**: Individuals flagged or charged.
- **Victim**: Individuals affected.
- **Vehicle**: Tracked assets.
- **Phone**: Tracked communication devices.

## Geography & Org
- **Location**: Specific geospatial points.
- **District**: Administrative divisions.
- **PoliceStation**: Sub-divisions within districts.
- **SocioEconomicProfile**: Base metrics for districts affecting baseline risk.

## Intelligence Outputs
- **Alert**: Anomaly engine outputs.
- **RiskScore**: Computed scores for districts/suspects.
- **GraphEdge**: Mapped relationships (e.g. `s_001` -[involved_in]-> `i_001`).
- **Report**: Generated weekly intelligence summaries.

See `catalyst/datastore/schema.sql` for exact column definitions.
