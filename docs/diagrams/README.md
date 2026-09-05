# System Diagrams

## Architecture Diagrams

### System Architecture
```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│   Frontend  │  HTTP   │   Backend   │   SQL   │  Database   │
│   (React)   │────────▶│  (FastAPI)  │────────▶│ (PostgreSQL)│
│  Port 5173  │◀────────│  Port 8000  │◀────────│  Port 5432  │
└─────────────┘  JSON   └─────────────┘  Data   └─────────────┘
                              │
                              │ AI/ML
                              ▼
                        ┌─────────────┐
                        │  AI Engine  │
                        │  - Parser   │
                        │  - Scorer   │
                        │  - Ranker   │
                        └─────────────┘
```

### Component Diagram
```
Frontend
├── Public Pages
│   ├── Home
│   ├── Login
│   └── Register
│
├── Recruiter Dashboard
│   ├── Upload Resume
│   ├── Job Management
│   ├── Candidate Ranking
│   └── Analytics
│
└── Candidate Portal
    ├── Profile
    ├── Resume Analysis
    └── Application Status

Backend
├── API Layer (FastAPI)
├── Business Logic (Services)
├── Data Layer (SQLAlchemy)
└── AI/ML Module
```

### Database ER Diagram
```
┌──────────┐         ┌─────────────┐        ┌──────────┐
│  Users   │────────▶│ Candidates  │────────│ Resumes  │
└──────────┘  1:1    └─────────────┘  1:N   └──────────┘
     │                      │
     │                      │ N:M
     │                      ▼
     │               ┌──────────────┐
     │               │ Applications │
     │               └──────────────┘
     │                      │
     │ 1:N                  │ N:1
     ▼                      ▼
┌──────────┐         ┌──────────┐
│   Jobs   │         │Interviews│
└──────────┘         └──────────┘
```

### User Flow Diagram
```
Recruiter Flow:
1. Login → 2. Dashboard → 3. Create Job → 4. Upload Resumes
   → 5. View Rankings → 6. Shortlist → 7. Schedule Interview

Candidate Flow:
1. Register → 2. Upload Resume → 3. Apply for Job
   → 4. View Analysis → 5. Track Status
```

### Data Flow - Resume Processing
```
1. Upload Resume (PDF/DOC)
   ↓
2. File Validation & Storage
   ↓
3. Text Extraction (PyPDF2/python-docx)
   ↓
4. NLP Processing (spaCy)
   ├── Skills Extraction
   ├── Experience Parsing
   └── Education Detection
   ↓
5. Job Matching & Scoring
   ↓
6. Store Results & Notify User
```

## Sequence Diagrams

### Resume Upload Sequence
```
User → Frontend → Backend → AI Engine → Database

1. User uploads file
2. Frontend validates file
3. POST /api/resumes/upload
4. Backend saves file
5. Trigger AI analysis
6. Extract text and skills
7. Calculate ATS score
8. Store in database
9. Return results to frontend
10. Display to user
```

### Authentication Flow
```
User → Frontend → Backend → Database

1. User enters credentials
2. POST /api/auth/login
3. Validate credentials
4. Query user from DB
5. Generate JWT token
6. Return token
7. Store token in localStorage
8. Include in subsequent requests
```

## Notes
- Diagrams will be created using tools like draw.io, Lucidchart, or Mermaid
- Detailed diagrams to be added during implementation phase
