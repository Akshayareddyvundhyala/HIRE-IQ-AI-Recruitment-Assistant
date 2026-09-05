# AI Resume Screening System

A full-stack AI-powered resume screening and candidate ranking system built with React and FastAPI.

## Project Overview

This system helps recruiters streamline their hiring process by:
- Uploading and analyzing candidate resumes
- Matching resumes with job descriptions using AI
- Ranking candidates based on ATS scores
- Managing the entire recruitment workflow

## Tech Stack

### Frontend
- React 18.2.0
- React Router DOM 6.20.0
- Vite 5.0.8
- Vanilla CSS3

### Backend (To Be Implemented)
- Python 3.10+
- FastAPI
- PostgreSQL
- SQLAlchemy ORM
- AI/ML (spaCy, scikit-learn)

## Project Structure

```
resumee/
│
├── frontend/                 # React application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── assets/          # Images, fonts
│   │   ├── components/      # React components
│   │   │   ├── common/      # Reusable UI components
│   │   │   ├── Navbar/      # Navigation bar
│   │   │   ├── Sidebar/     # Sidebar navigation
│   │   │   └── Footer/      # Footer component
│   │   │
│   │   ├── pages/           # Page components
│   │   │   ├── public/      # Public pages (Home, Login, etc.)
│   │   │   ├── recruiter/   # Recruiter dashboard pages
│   │   │   ├── candidate/   # Candidate pages
│   │   │   └── admin/       # Admin pages
│   │   │
│   │   ├── services/        # API service layer
│   │   ├── context/         # React Context (Auth, Theme)
│   │   ├── routes/          # Routing configuration
│   │   ├── data/            # Mock data
│   │   ├── styles/          # Global styles
│   │   ├── App.js           # Main App component
│   │   └── index.js         # Entry point
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── backend/                 # FastAPI application (placeholder)
│   ├── app/
│   │   ├── main.py          # FastAPI app entry
│   │   ├── config/          # Configuration
│   │   ├── database/        # Database connection
│   │   ├── models/          # SQLAlchemy models
│   │   ├── schemas/         # Pydantic schemas
│   │   ├── routers/         # API routes
│   │   ├── services/        # Business logic
│   │   ├── ai/              # AI/ML modules
│   │   ├── utils/           # Utilities
│   │   └── middleware/      # Custom middleware
│   │
│   ├── uploads/             # Resume uploads
│   ├── requirements.txt     # Python dependencies
│   └── .env                 # Environment variables
│
├── database/                # Database documentation
│   └── README.md
│
├── docs/                    # Project documentation
│   ├── requirements/        # Requirements docs
│   ├── diagrams/            # Architecture diagrams
│   └── API-documentation/   # API docs
│
├── .gitignore
└── README.md
```

## Routes

### Public Routes
- `/` - Home/Landing page
- `/login` - User login
- `/register` - User registration
- `/contact` - Contact page
- `/demo` - Component demo

### Recruiter Routes
- `/dashboard` - Main recruiter dashboard
- `/upload-resume` - Upload candidate resumes
- `/job-description` - Manage job postings
- `/candidate-ranking` - View ranked candidates
- `/analytics` - Hiring analytics
- `/notifications` - Notifications
- `/search` - Search candidates/jobs

### Candidate Routes
- `/resume-analysis` - Resume analysis results
- `/candidate-profile` - Candidate details
- `/resume-comparison` - Compare resumes
- `/profile` - User profile

### Admin Routes
- `/settings` - System settings

## Getting Started

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Open browser at: `http://localhost:5173`

5. Build for production:
```bash
npm run build
```

### Backend Setup (Coming Soon)

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Setup database (see `database/README.md`)

5. Run FastAPI server:
```bash
uvicorn app.main:app --reload
```

6. API docs at: `http://localhost:8000/docs`

## Features

### Current (Frontend)
✅ Complete UI with 18+ pages
✅ Responsive navigation system
✅ Comprehensive UI component library
✅ Mock API services layer
✅ Role-based page organization
✅ Routing with React Router
✅ Context API for state management

### Planned (Backend)
⏳ User authentication & authorization
⏳ Resume upload and parsing
⏳ AI-powered resume analysis
⏳ Job posting management
⏳ Candidate ranking algorithm
⏳ Interview scheduling
⏳ Analytics and reporting
⏳ Email notifications

## Development Notes

- Frontend is fully functional with mock data
- Backend structure is created but not implemented
- Database schema is documented but not created
- AI/ML modules are placeholders

## Documentation

- [Requirements](docs/requirements/README.md)
- [API Documentation](docs/API-documentation/README.md)
- [System Diagrams](docs/diagrams/README.md)
- [Database Schema](database/README.md)

## Contributing

This is a private project. Contribution guidelines will be added if open-sourced.

## License

Proprietary - All rights reserved
