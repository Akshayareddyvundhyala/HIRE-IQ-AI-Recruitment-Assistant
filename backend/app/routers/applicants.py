from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.application import Application

router = APIRouter()


@router.get("/job/{job_id}")
def get_job_applicants(
    job_id: int,
    include_explanation: bool = False,
    db: Session = Depends(get_db)
):
    """
    Get all applicants for a specific job.
    Set include_explanation=true to include AI explanations in the response.
    """

    applications = db.query(Application).filter(
        Application.job_id == job_id
    ).order_by(
        Application.match_score.desc()
    ).all()

    if not applications:
        raise HTTPException(
            status_code=404,
            detail="No applicants found for this job"
        )

    applicants = []

    for application in applications:
        applicant_data = {
            "application_id": application.id,
            "candidate_id": application.candidate_id,
            "resume_id": application.resume_id,
            "match_score": application.match_score,
            "ats_score": application.ats_score,
            "status": application.status
        }
        
        if include_explanation and application.explanation:
            applicant_data["explanation"] = application.explanation
        
        applicants.append(applicant_data)

    return {
        "job_id": job_id,
        "total_applicants": len(applicants),
        "applicants": applicants
    }