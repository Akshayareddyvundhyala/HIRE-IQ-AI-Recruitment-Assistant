from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.application import Application
from app.models.job import Job
from app.models.user import User
from app.core.deps import require_role

router = APIRouter()


@router.get("/job/{job_id}")
def rank_candidates(
    job_id: int,
    include_explanation: bool = False,
    current_user: User = Depends(require_role("recruiter", "admin")),
    db: Session = Depends(get_db)
):
    """
    Rank candidates for a specific job created by the current recruiter.
    Set include_explanation=true to include AI explanations in the response.
    """
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    if current_user.role.lower() != "admin" and job.recruiter_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. You can only rank candidates for jobs you created."
        )

    applications = db.query(Application).filter(
        Application.job_id == job_id
    ).order_by(
        Application.match_score.desc()
    ).all()

    if not applications:
        raise HTTPException(
            status_code=404,
            detail="No applications found for this job"
        )

    ranking = []

    for rank, application in enumerate(applications, start=1):
        rank_data = {
            "rank": rank,
            "application_id": application.id,
            "candidate_id": application.candidate_id,
            "resume_id": application.resume_id,
            "match_score": application.match_score,
            "ats_score": application.ats_score,
            "status": application.status
        }
        
        if include_explanation and application.explanation:
            rank_data["explanation"] = application.explanation
        
        ranking.append(rank_data)

    return {
        "job_id": job_id,
        "total_candidates": len(ranking),
        "ranking": ranking
    }