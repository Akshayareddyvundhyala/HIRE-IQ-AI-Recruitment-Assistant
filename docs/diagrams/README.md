# Architecture notes

## Current request flow

```text
Browser
  ├── Root Vite UI: mock data in root src/services/
  └── Separate frontend/ Vite client: HTTP requests
        │
        ▼
      FastAPI (/api/*)
        ├── Authentication and route handlers
        ├── Resume parsing and matching logic
        └── SQLAlchemy
              │
              ▼
          PostgreSQL
```

The matching code runs inside the FastAPI application; it is not a separately deployed AI service. The root UI currently uses mock services, while the `frontend/` client contains the HTTP API wrapper.

## Current data model

```text
users ──< jobs
  │         │
  ├──< resumes
  │         │
  └──< applications >── jobs
             │
             └── stores match scores and optional explanation JSON
```

`applications` refers to a user, resume, and job. The repository currently defines no separate candidate, interview, skill, or notification tables.

## Main processing flow

1. The API stores an uploaded resume file and its metadata.
2. The parser extracts text from supported document formats.
3. The analyzer computes TF-IDF similarity and matches terms from a predefined skill list.
4. Applications store the resulting scores and explanation.
5. Recruiter endpoints expose applicants, rankings, and pairwise comparisons.

## Ports

- Vite development server: typically `5173`.
- FastAPI: `8000`.
- PostgreSQL: typically `5432`.
