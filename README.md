# HIRE-IQ AI Recruitment Assistant

A recruitment prototype with a React/Vite interface and a FastAPI backend. The backend supports resume parsing, job matching, candidate ranking, applications, and recruitment analytics. The root-level UI currently uses mock services; the separate `frontend/` app includes an HTTP API client.

## Features

- Resume upload and PDF/DOC/DOCX text extraction
- TF-IDF similarity and rule-based skill matching
- Job postings, applications, applicant ranking, and candidate comparison
- JWT authentication, password-reset OTP, and Google OAuth endpoints
- Recruiter and administrator APIs, plus dashboard analytics

The matching scores are screening aids, not hiring decisions. Recruiters should review candidate materials themselves.

## Technology

- **UI:** React 18, React Router, Vite
- **API:** FastAPI, SQLAlchemy, Pydantic
- **Database:** PostgreSQL
- **Matching:** Scikit-learn TF-IDF/cosine similarity and a predefined skill list
- **Resume parsing:** PyPDF2 and python-docx

## Repository layout

```text
.
├── backend/                 # FastAPI app, models, routers, and requirements
├── database/                # Database setup documentation
├── docs/                    # API, architecture, requirements, and feature docs
├── frontend/                # Separate Vite client with an HTTP API service
├── src/                     # Root Vite prototype UI and mock services
├── index.html               # Root Vite entry point
├── package.json             # Root UI scripts and dependencies
└── README.md
```

## Requirements

- Node.js 18 or newer
- Python 3.10 or newer
- PostgreSQL

## Setup

### 1. Configure PostgreSQL and the backend

Create a PostgreSQL database named `resumee_db`, then create a backend environment file from the example:

```powershell
Copy-Item backend\.env.example backend\.env
```

Edit `backend\.env` and set `DATABASE_URL` to your local PostgreSQL credentials. Replace the example `SECRET_KEY` with a long random value. To enable password-reset email or Google sign-in, also configure the SMTP or Google OAuth settings described in [Forgot password and Google OAuth](FORGOT_PASSWORD_AND_GOOGLE_OAUTH_SETUP.md) and [Email setup](EMAIL_SETUP_GUIDE.md).

Install the backend dependencies and initialize the tables:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m app.database.init_db
```

Start the API from the `backend` directory:

```powershell
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

The API root is <http://127.0.0.1:8000/>. Interactive API documentation is at <http://127.0.0.1:8000/docs>, and the health check is <http://127.0.0.1:8000/api/health>.

### 2. Run the root-level UI

In a second terminal, from the repository root:

```powershell
npm install
npm run dev
```

Open the URL printed by Vite (normally <http://localhost:5173>). The root-level prototype uses local mock data and does not persist changes to the backend.

### Optional: run the `frontend/` client

The separate client has its own Vite project and HTTP services. To run it instead:

```powershell
cd frontend
npm install
npm run dev
```

Set `VITE_API_URL` in `frontend\.env` if the API is not at the default `http://localhost:8000/api`.

## API overview

All application routes are under `/api`. The main route groups are:

| Route group | Examples |
| --- | --- |
| Authentication | `/auth/register`, `/auth/login`, `/auth/me`, `/auth/forgot-password` |
| Jobs | `/jobs/`, `/jobs/my`, `/jobs/{job_id}` |
| Resumes | `/resumes/upload`, `/resumes/{resume_id}/analyze` |
| Applications | `/applications/apply`, `/applications/explanation/{application_id}` |
| Screening | `/applicants/job/{job_id}`, `/ranking/job/{job_id}`, `/comparison/compare` |
| Analytics | `/analytics/dashboard` |

See the [API documentation](docs/API-documentation/README.md) for methods, parameters, and access notes.

## Documentation

- [API documentation](docs/API-documentation/README.md)
- [Database setup](database/README.md)
- [Architecture diagrams](docs/diagrams/README.md)
- [Project requirements](docs/requirements/README.md)
- [AI match explanations](docs/AI_EXPLANATION_FEATURE.md)
- [Frontend integration](docs/FRONTEND_INTEGRATION_GUIDE.md)
- [Email setup](EMAIL_SETUP_GUIDE.md)
- [Forgot password and Google OAuth](FORGOT_PASSWORD_AND_GOOGLE_OAUTH_SETUP.md)

## License

No license file is currently included in this repository.
