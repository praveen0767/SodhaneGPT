# Catalyst Mapping

This document details how CrimeGraph AI utilizes the Zoho Catalyst ecosystem.

| CrimeGraph Module | Catalyst Service | Description |
| :--- | :--- | :--- |
| **Frontend App** | **App Sail / Web Client** | Hosting the Next.js React application. |
| **API Endpoints** | **Advanced I/O Functions** | Node.js Express endpoints serving intelligence data. |
| **Scheduled Scoring** | **Catalyst Cron** | Background jobs refreshing risk scores and hotspots. |
| **Database** | **Catalyst Data Store** | 16 relational tables storing incidents, suspects, alerts, etc. |
| **File Uploads** | **Catalyst Stratus** | Handling CSV/Excel ingestion workflows. |
| **AI Copilot** | **Catalyst QuickML** | LLM integration for natural language queries and RAG. |
| **Entity Auth** | **Catalyst Authentication** | (Planned) Role-based access for police districts. |
