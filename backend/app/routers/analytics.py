from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database.database import get_db
from app.models.application import Application
from app.models.job import Job
from app.models.user import User

router = APIRouter()


@router.get("/dashboard")
def get_analytics(
    db: Session = Depends(get_db)
):

    total_candidates = db.query(User).filter(
        User.role == "candidate"
    ).count()

    total_recruiters = db.query(User).filter(
        User.role == "recruiter"
    ).count()

    total_jobs = db.query(Job).count()

    total_applications = db.query(Application).count()

    shortlisted = db.query(Application).filter(
        Application.status == "shortlisted"
    ).count()

    rejected = db.query(Application).filter(
        Application.status == "rejected"
    ).count()

    average_match_score = db.query(
        func.avg(Application.match_score)
    ).scalar()

    average_ats_score = db.query(
        func.avg(Application.ats_score)
    ).scalar()

    return {
        "total_candidates": total_candidates,
        "total_recruiters": total_recruiters,
        "total_jobs": total_jobs,
        "total_applications": total_applications,
        "shortlisted": shortlisted,
        "rejected": rejected,
        "average_match_score": round(
            float(average_match_score or 0), 2
        ),
        "average_ats_score": round(
            float(average_ats_score or 0), 2
        )
    }