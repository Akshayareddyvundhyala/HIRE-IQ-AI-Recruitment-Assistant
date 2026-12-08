# Root UI services

The root-level UI uses mock services for authentication, resumes, candidates, jobs, notifications, and analytics. These services return local demo data and simulated responses; they do not call the FastAPI backend or persist data to PostgreSQL.

The service modules are exported through `src/services/index.js`. Do not use the mock UI to verify API behavior. To test backend integration, use the separate client in `frontend/` and the API routes listed in [the API reference](../../docs/API-documentation/README.md).
