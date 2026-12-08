# Project requirements and status

This page distinguishes current repository behavior from desired capabilities. Items described as planned are not claims of a production-ready feature.

## Implemented in the backend

- Account registration/login, JWT authentication, role checks on selected recruiter/admin routes, profile updates, password-reset OTP endpoints, and Google OAuth endpoint.
- PostgreSQL persistence for users, jobs, resumes, and applications.
- PDF/DOC/DOCX resume upload and text extraction.
- TF-IDF text similarity, predefined-list skill extraction, weighted ATS score, match explanations, and job recommendations.
- Job management, applications, applicant ranking, two-candidate comparison, and dashboard-level analytics.

## Implemented in the UI

- Root-level Vite interface with mock services and local demo data.
- Separate `frontend/` client with an HTTP service layer for the API.

The root UI's mock services do not persist to PostgreSQL. Verify the separate client and API together for any end-to-end workflow.

## Operational requirements

- Node.js 18+ for the Vite clients.
- Python 3.10+ and PostgreSQL for the API.
- Set database, signing key, and optional SMTP/OAuth credentials using `backend/.env`.
- Keep uploaded resumes, environment files, and database backups private and out of version control.

## Planned / requires further validation

- Production-grade authentication and authorization on every data-access route.
- Durable upload storage, upload-size enforcement, and safer file-name handling.
- Automated backend/frontend integration tests and deployment configuration.
- Interview scheduling, notifications, reporting exports, and advanced analytics.
- Performance, accessibility, and load testing against measurable targets.
