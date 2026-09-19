# AI Resume Screening & Recruitment Assistant

A modern, full-stack AI-powered resume screening, applicant tracking, and candidate ranking system built with **React 18**, **FastAPI**, **PostgreSQL**, and **Scikit-Learn**.

## 🔗 Repository

**GitHub:** [https://github.com/Akshayareddyvundhyala/ai-recruitment-assistant](https://github.com/Akshayareddyvundhyala/ai-recruitment-assistant)

---

## 📌 Project Overview

This system streamlines recruitment by automating candidate evaluation, screening, and comparison:
- **Resume Upload & Parsing**: Supports PDF and DOCX extraction.
- **AI Matching & Analysis**: Computes ATS match scores using TF-IDF vectorization and cosine similarity.
- **Skill Extraction & Gap Analysis**: Automatically extracts technical skills and highlights missing qualifications.
- **Candidate Ranking**: Ranks candidates dynamically based on job-specific relevance.
- **Side-by-Side Comparison**: Allows recruiters to compare multiple candidates on qualifications, experience, and match metrics.
- **Recruitment Analytics**: Real-time hiring funnel metrics, applicant status tracking, and analytics dashboards.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18.2.0
- **Build Tool**: Vite 5.0.8
- **Routing**: React Router DOM 6.20.0
- **Styling**: Vanilla CSS3 (responsive design, modern dark/light card UI, glassmorphism modals)
- **State Management**: React Context API (Auth, Theme)

### Backend
- **Framework**: FastAPI (Python 3.10+)
- **Server**: Uvicorn ASGI
- **ORM & Database**: SQLAlchemy 2.0 with PostgreSQL (`psycopg2`)
- **Validation & Settings**: Pydantic v2 & Pydantic Settings
- **Security & Auth**: Passlib (Bcrypt), Python-Jose (JWT tokens)
- **Document Parsing**: PyPDF, python-docx

### AI / ML Engine
- **Text Vectorization**: Scikit-Learn `TfidfVectorizer`
- **Similarity Scoring**: Scikit-Learn Cosine Similarity
- **Skill Extraction**: Regex-based tokenized skill matching across technical domains

---

## 📁 Project Structure

```
resumee/
│
├── frontend/                 # React + Vite application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── assets/          # Images and styling assets
│   │   ├── components/      # Reusable UI components
│   │   │   ├── common/      # Buttons, Badges, Modals, Cards
│   │   │   ├── Navbar/      # Top navigation
│   │   │   ├── Sidebar/     # Recruiter/Candidate sidebar
│   │   │   └── Footer/      # Footer component
│   │   ├── pages/           # Application views
│   │   │   ├── public/      # Home, Login, Register, Contact
│   │   │   ├── recruiter/   # Dashboard, JobPost, Ranking, Comparison, Analytics
│   │   │   ├── candidate/   # Resume Analysis, Profile, Applications
│   │   │   └── admin/       # Admin Dashboard & Settings
│   │   ├── services/        # Fetch API client layer (auth, jobs, applications)
│   │   ├── context/         # Auth and Theme context providers
│   │   ├── routes/          # Protected, Public, and Role-based routing
│   │   └── styles/          # Global theme and reset styles
│   ├── package.json
│   └── vite.config.js
│
├── backend/                 # FastAPI REST API
│   ├── app/
│   │   ├── main.py          # Application entry point & router mounting
│   │   ├── config/          # Pydantic environment configuration
│   │   ├── core/            # Security helpers, JWT, dependencies
│   │   ├── database/        # SQLAlchemy engine, session, and initialization
│   │   ├── models/          # Database models (User, Job, Resume, Application)
│   │   ├── schemas/         # Pydantic request/response schemas
│   │   ├── routers/         # API endpoints (Auth, Jobs, Resumes, Ranking, Comparison)
│   │   ├── services/        # Resume parser & business logic
│   │   ├── ai/              # AI analyzer & TF-IDF similarity matcher
│   │   └── utils/           # Helper utilities
│   ├── uploads/             # Uploaded resume storage
│   ├── requirements.txt     # Python dependencies
│   ├── start_backend.bat    # Windows backend startup script
│   └── .env                 # Environment variables (not committed)
│
├── database/                # Database documentation & schemas
│   └── README.md
│
├── docs/                    # Architectural diagrams & specifications
│   ├── requirements/
│   ├── diagrams/
│   └── API-documentation/
│
└── README.md
```

---

## 🚦 Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **Python** (v3.10+)
- **PostgreSQL** (running on port `5432`)

---

### 1. Database Setup
1. Ensure PostgreSQL service is running:
   ```sql
   CREATE DATABASE resumee_db;
   ```
2. Configure credentials in `backend/.env`:
   ```env
   DATABASE_URL=postgresql://postgres:password@localhost:5432/resumee_db
   SECRET_KEY=your_secret_key_here
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   CORS_ORIGINS=["http://localhost:5173", "http://127.0.0.1:5173"]
   ```
3. Initialize tables (automatic on app startup or run):
   ```bash
   cd backend
   python -m app.database.init_db
   ```

---

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Activate your virtual environment:
   - **Windows:**
     ```bash
     venv\Scripts\activate
     ```
   - **Linux / macOS:**
     ```bash
     source venv/bin/activate
     ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the FastAPI server:
   - **Using script (Windows):** `start_backend.bat`
   - **Or directly with Uvicorn:**
     ```bash
     uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
     ```
5. Check backend health:
   - **API Root:** [http://127.0.0.1:8000/](http://127.0.0.1:8000/)
   - **Interactive Swagger Docs:** [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
   - **ReDoc:** [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)

---

### 3. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser:
   - **Frontend URL:** [http://localhost:5173](http://localhost:5173)

---

## 🌐 Application Endpoints & Pages

### Frontend Routes
| Route | Access | Description |
| :--- | :--- | :--- |
| `/` | Public | Landing page with platform features overview |
| `/login` | Public | Role-aware login for Recruiters & Candidates |
| `/register` | Public | Account creation |
| `/dashboard` | Recruiter | Recruiter dashboard with metrics & active postings |
| `/job-description` | Recruiter | Create, edit, and delete job openings |
| `/candidate-ranking` | Recruiter | Ranked candidate list sorted by match percentage |
| `/resume-comparison` | Recruiter | Side-by-side comparison of multiple applicants |
| `/analytics` | Recruiter | Recruitment pipeline insights |
| `/resume-analysis` | Candidate | Upload resume to evaluate match score against jobs |

### Core Backend API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health status |
| `POST` | `/api/auth/register` | Register a new user account |
| `POST` | `/api/auth/login` | Authenticate user & issue JWT |
| `GET` | `/api/jobs/` | List all active job postings |
| `POST` | `/api/jobs/` | Create a new job description |
| `PUT` | `/api/jobs/{id}` | Update an existing job description |
| `DELETE` | `/api/jobs/{id}` | Delete a job and its applications |
| `POST` | `/api/resumes/upload` | Upload & parse a candidate resume |
| `POST` | `/api/applications/apply` | Apply to a job and calculate AI match score |
| `GET` | `/api/ranking/job/{job_id}` | Fetch ranked candidates for a specific job |
| `POST` | `/api/comparison/compare` | Compare two candidates for a role |
| `GET` | `/api/analytics/overview` | Platform-wide recruitment analytics |

---

## ✨ Features Status

### Implemented & Verified
- ✅ **Full-Stack Integration**: Frontend React UI connected to FastAPI backend with CORS enabled.
- ✅ **PostgreSQL Database**: Relational schema (`users`, `jobs`, `resumes`, `applications`) active and running.
- ✅ **AI Matching Engine**: Scikit-learn TF-IDF vectorization with cosine similarity scoring.
- ✅ **Resume Parsing**: Text extraction from PDF (`pypdf`) and Word (`python-docx`).
- ✅ **Authentication**: JWT token-based auth with secure password hashing.
- ✅ **Job Management**: Full CRUD — create, view (modal), edit (modal), and delete (with confirmation) job postings.
- ✅ **Candidate Ranking**: Sorting candidates by relevance and ATS compatibility.
- ✅ **Candidate Comparison**: Detailed multi-metric comparison between applicants.
- ✅ **Interactive API Documentation**: Live Swagger UI at `/docs`.
- ✅ **Responsive Modals**: View, Edit, and Delete job modals with smooth animations.
- ✅ **Clean UI**: Removed extraneous footer and tips sections for a cleaner recruiter experience.

### Future Roadmap
- ⏳ In-browser PDF resume viewer for recruiters.
- ⏳ Expanded taxonomy for 100+ modern engineering and cloud skills.
- ⏳ Recruiter email notification triggers for top-matching applicants.
- ⏳ Automated mock interview scheduling assistant.

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
