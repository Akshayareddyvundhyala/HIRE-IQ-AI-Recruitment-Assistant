from fastapi import APIRouter, Depends, HTTPException, status as http_status
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.application import Application
from app.models.job import Job
from app.models.user import User
from app.core.deps import require_role

router = APIRouter()


@router.put("/{application_id}")
def update_application_status(
    application_id: int,
    status: str,
    current_user: User = Depends(require_role("recruiter", "admin")),
    db: Session = Depends(get_db)
):

    application = db.query(Application).filter(
        Application.id == application_id
    ).first()

    if not application:
        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    job = db.query(Job).filter(Job.id == application.job_id).first()
    if job and current_user.role.lower() != "admin" and job.recruiter_id != current_user.id:
        raise HTTPException(
            status_code=http_status.HTTP_403_FORBIDDEN,
            detail="Access denied. You can only update applications for jobs you created."
        )

    allowed_statuses = [
        "applied",
        "shortlisted",
        "rejected"
    ]

    if status.lower() not in allowed_statuses:
        raise HTTPException(
            status_code=400,
            detail="Invalid status. Use applied, shortlisted, or rejected"
        )

    application.status = status.lower()

    db.commit()
    db.refresh(application)

    return {
        "message": "Application status updated successfully",
        "application_id": application.id,
        "status": application.status
    }