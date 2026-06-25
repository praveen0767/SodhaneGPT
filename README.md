# SodhaneGPT (Command Center Edition)

**Tagline:** From fragmented crime records to actionable intelligence

## Problem Statement
Crime data currently sits in fragmented silos, making it hard to discover criminal networks, identify repeat offenders, detect district-level hotspots, and analyze spatiotemporal crime trends.

## Solution
SodhaneGPT is a premium, government-grade crime intelligence operating system that unifies incidents, suspects, victims, locations, and other entities into a single intelligence layer. It provides interactive dashboards, geospatial hotspot maps, criminal link graphs, scheduled risk scoring, anomaly alerts, and a secure intelligence copilot for natural-language queries.

## Architecture & Tech Stack
Built for the Karnataka State Police Datathon 2026 using a **Catalyst-first** architecture:
- **Frontend UI**: Next.js (App Router) + TypeScript + Tailwind CSS
- **UX Paradigm**: Persistent Left Sidebar, Side Drawers, Global Sticky Filters
- **Visualization**: Recharts (charts), Mapbox (maps), Cytoscape.js (graphs)
- **Backend APIs**: Zoho Catalyst Serverless Functions (`zcatalyst-sdk-node`)
- **Database**: Catalyst Data Store (16 Normalized Tables)
- **File Storage**: Catalyst Stratus (File ingestion handlers)
- **Scheduled Jobs**: Catalyst Cron (Hotspot clustering, Risk Scoring, Alerts)
- **Strategic Intelligence Layer**: CrimeDNA behavioral vectors, Entity Influence scoring, District Risk reasoning, and chronological Timelines.

## Local Development & Testing
1. Clone this repository.
2. Run `npm install` in the `frontend` directory.
3. Add `NEXT_PUBLIC_MAPBOX_TOKEN` to `frontend/.env.local` to enable interactive mapping.
4. Open `frontend/lib/api.ts` and ensure the `USE_MOCK` toggle is set based on your needs:
   - `USE_MOCK = true`: Runs the frontend purely against local, in-memory simulated data. Perfect for offline demos.
   - `USE_MOCK = false`: Connects the frontend to the live Catalyst Backend functions.
5. To run the frontend:
   ```bash
   cd frontend
   npm run dev
   ```
6. Navigate to `http://localhost:3000` to interact with the Command Center.

## Catalyst Backend Integration (Live Mode)
When `USE_MOCK = false`, the application leverages the live backend:
- Run `catalyst serve` in the project root to spin up the local API emulator.
- Ensure your 16 entity tables (Incident, Suspect, Alert, GraphEdge, District, etc.) exist in the Catalyst Data Store.
- The endpoints in `catalyst/functions/` utilize `catalyst.initialize(req).zcql()` to run real SQL queries against the datastore and compute intelligence metrics server-side.

## End-to-End System Capabilities

### 1. Command Center UX
- **No-Scroll Architecture**: Locked viewport layout preventing Maps and Graphs from scrolling out of frame.
- **Side Drawers**: Deeply investigate specific map clusters and incident rows via slide-out panels, retaining map context.
- **Entity Context Panel**: Click any suspect or incident in the Network Graph to load known aliases and recent activity on the right side.

### 2. Strategic Intelligence Layer (Phase 4 Additions)
- **CrimeDNA Engine**: Deterministic behavioral vector extraction mapping similarity across incidents using cosine distance and structural heuristics. Matches are available directly in the Incident Drawer.
- **Criminal Influence Engine**: Graph centrality calculation identifying "Hubs" and "Brokers" inside criminal networks, automatically classifying high-value targets in the Network Panel.
- **District Intelligence Briefs**: Generates an automated, executive-ready textual briefing that correlates crime trends with socio-economic context (e.g. unemployment rates, urbanization) to recommend strategic actions.
- **Timeline & Escalation Builder**: Maps entity events chronologically to detect rapid severity escalations and operational MO drift.

### 3. Unified Information Flow
- **Dashboard ➔ Map**: High-risk districts on the dashboard drill down into specific map clusters.
- **Map ➔ Incidents**: Clicking a hotspot pin slides out the exact incident records comprising that cluster.
- **Incidents ➔ Network**: Action buttons on the incident drawer instantly extract the Cytoscape entity link graph for that record.

## Next Steps / Future Roadmap
- Implement ingestion-time fuzzy matching via Catalyst Stratus for unstructured Excel uploads.
- Connect Copilot endpoints to live Catalyst QuickML models.
- Deploy the frontend via Catalyst App Sail.
