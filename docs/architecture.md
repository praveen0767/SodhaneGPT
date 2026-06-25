# Phase 2 Architecture

CrimeGraph AI uses a "Catalyst-first" architecture designed for scalability, explainability, and integration into state police workflows.

## 1. Frontend (Next.js + App Router)
- Connects to Catalyst APIs via `lib/api.ts`
- Uses `recharts` for crime trend dashboards
- Uses `react-map-gl` and Mapbox for geospatial hotspots
- Uses `cytoscape` for interactive criminal networks

## 2. API Layer (Catalyst Serverless Functions)
- Hosted in `/catalyst/functions/`
- Advanced I/O endpoints exposing specific intelligence microservices (`dashboard`, `hotspots`, `network`, `copilot`, etc.)

## 3. Intelligence Core (`shared/intelligence/`)
A suite of transparent, explainable TypeScript engines:
- **Hotspot Engine:** DBSCAN-based clustering.
- **Graph Builder:** Entity-relationship mapping.
- **Behavior/Similarity Engine:** Vectorized modus operandi matching.
- **Risk Engine:** Weighted scoring formula based on socio-economic profiles and incident history.
- **Anomaly Engine:** Statistical spike detection.
- **Entity Resolution:** Fuzzy matching for deduplication (e.g. matching aliases).

## 4. Scheduled Jobs (Catalyst Cron)
- `refresh-hotspots`: Re-runs clustering algorithms.
- `refresh-alerts`: Generates notifications based on the Anomaly Engine.
- `refresh-risk-scores`: Re-evaluates risk for districts and suspects.
- `generate-weekly-report`: Compiles the `reports` table.

## 5. Storage
- **Catalyst Data Store:** 16 relational tables mapped in `schema.sql`.
- **Catalyst Stratus:** File ingestion handlers for raw datasets.
