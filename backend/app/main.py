"""
FastAPI Main Application
Backend API for AI Resume Screening System
"""

from app.routers import resumes
from app.routers import auth
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import jobs
from app.routers import applications
from app.routers import ranking
from app.routers import status
from app.routers import applicants
from app.routers import analytics
from app.routers import admin
from app.routers import comparison

# Create FastAPI app instance
app = FastAPI(
    title="AI Resume Screening API",
    description="Backend API for AI-powered resume screening and candidate ranking",
    version="1.0.0"
)

# CORS middleware configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://hireiq-recruitment-assistant.vercel.app/"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "AI Resume Screening API",
        "version": "1.0.0",
        "status": "active"
    }

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}

# Import and include routers (to be implemented)
# from app.routers import auth, candidates, jobs, resumes, analytics
# app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
# app.include_router(candidates.router, prefix="/api/candidates", tags=["Candidates"])
# app.include_router(jobs.router, prefix="/api/jobs", tags=["Jobs"])
# app.include_router(resumes.router, prefix="/api/resumes", tags=["Resumes"])
# app.include_router(analytics.router, prefix="/api/analytics", tags=["Analytics"])

app.include_router(
    resumes.router,
    prefix="/api/resumes",
    tags=["Resumes"]
)

app.include_router(
    auth.router,
    prefix="/api/auth",
    tags=["Authentication"]
)

app.include_router(
    applications.router,
    prefix="/api/applications",
    tags=["Applications"]
)

app.include_router(
    jobs.router,
    prefix="/api/jobs",
    tags=["Jobs"]
)

app.include_router(
    ranking.router,
    prefix="/api/ranking",
    tags=["Ranking"]
)

app.include_router(
    status.router,
    prefix="/api/status",
    tags=["Application Status"]
)

app.include_router(
    applicants.router,
    prefix="/api/applicants",
    tags=["Applicants"]
)

app.include_router(
    analytics.router,
    prefix="/api/analytics",
    tags=["Analytics"]
)

app.include_router(
    admin.router,
    prefix="/api/admin",
    tags=["Admin"]
)

app.include_router(
    comparison.router,
    prefix="/api/comparison",
    tags=["Comparison"]
)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
