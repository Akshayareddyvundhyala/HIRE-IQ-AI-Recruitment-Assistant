# API reference

The FastAPI application is served on port `8000`. Interactive OpenAPI documentation is available at `http://127.0.0.1:8000/docs`; ReDoc is at `http://127.0.0.1:8000/redoc`. Routes listed here are mounted below `/api`.

Protected endpoints use `Authorization: Bearer <token>`. Access requirements are noted where implemented; consult the interactive docs for request schemas and response details.

## Health

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |

## Authentication

| Method | Path | Notes |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register an account |
| `POST` | `/api/auth/login` | Authenticate and return a JWT |
| `GET` | `/api/auth/me` | Current authenticated account |
| `PUT` | `/api/auth/profile` | Update the current account |
| `GET` | `/api/auth/user/{user_id}` | Public user lookup |
| `POST` | `/api/auth/forgot-password?email=...` | Request a password-reset OTP |
| `POST` | `/api/auth/verify-otp?email=...&otp=...` | Verify an OTP |
| `POST` | `/api/auth/reset-password?email=...&otp=...&new_password=...` | Reset a password |
| `POST` | `/api/auth/google` | Exchange a Google authorization code |

## Jobs

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | `/api/jobs/` | List jobs |
| `GET` | `/api/jobs/my` | Jobs scoped to the current recruiter (recruiter/admin) |
| `GET` | `/api/jobs/{job_id}` | Get a job |
| `POST` | `/api/jobs/` | Create a job (recruiter/admin) |
| `PUT` | `/api/jobs/{job_id}` | Update a job (owner/admin) |
| `PUT` | `/api/jobs/{job_id}/close` | Toggle job active/closed (owner/admin) |
| `DELETE` | `/api/jobs/{job_id}` | Mark a job deleted (owner/admin) |

## Resumes and applications

| Method | Path | Notes |
| --- | --- | --- |
| `POST` | `/api/resumes/upload?user_id=...` | Upload a PDF, DOC, or DOCX file |
| `POST` | `/api/resumes/{resume_id}/analyze?job_description=...` | Analyze a resume against text |
| `POST` | `/api/resumes/{resume_id}/match/{job_id}` | Match a resume against a job |
| `GET` | `/api/resumes/{resume_id}/recommended-jobs` | Recommend active jobs |
| `POST` | `/api/applications/apply?candidate_id=...&resume_id=...&job_id=...` | Submit an application and calculate scores |
| `GET` | `/api/applications/explanation/{application_id}` | Get a stored match explanation |
| `PUT` | `/api/status/{application_id}?status=...` | Set status to `applied`, `shortlisted`, or `rejected` (recruiter/admin) |

## Screening, analytics, and administration

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | `/api/applicants/job/{job_id}?include_explanation=true` | List applicants for a job (recruiter/admin) |
| `GET` | `/api/ranking/job/{job_id}?include_explanation=true` | Rank applicants by match score (recruiter/admin) |
| `POST` | `/api/comparison/compare` | Compare two applications for a job (recruiter/admin) |
| `GET` | `/api/analytics/dashboard` | Aggregate recruitment metrics |
| `GET` | `/api/admin/candidates` | List candidates (admin) |
| `GET` | `/api/admin/recruiters` | List recruiters (admin) |
| `GET` | `/api/admin/jobs` | List jobs (admin) |

The admin router also exposes detail and delete operations for candidates, recruiters, and jobs. Request and response schemas are available in Swagger UI.

## Notes

- Some resume and application routes currently accept identifiers as request parameters rather than deriving them from the authenticated user. Do not expose this API publicly without reviewing and tightening authorization.
- Email and Google OAuth endpoints require corresponding backend environment variables and provider configuration.
