from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.application import Application

router = APIRouter()


@router.put("/{application_id}")
def update_application_status(
    application_id: int,
    status: str,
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