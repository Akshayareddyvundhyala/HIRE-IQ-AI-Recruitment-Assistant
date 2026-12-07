from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.job import Job
from app.models.user import User
from app.schemas.job import JobCreate, JobResponse
from app.core.deps import require_role, get_optional_current_user


router = APIRouter()


def _verify_job_owner(job: Job, current_user: User):
    """Ensure recruiters can only access/modify jobs they created."""
    if current_user.role.lower() != "admin" and job.recruiter_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. You can only access jobs you created."
        )


@router.post("/", response_model=JobResponse)
def create_job(
    job: JobCreate,
    current_user: User = Depends(require_role("recruiter", "admin")),
    db: Session = Depends(get_db)
):
    """Create a job owned by the authenticated recruiter."""
    owner_id = (
        current_user.id
        if current_user.role.lower() == "recruiter"
        else job.recruiter_id
    )

    if owner_id <= 0:
        raise HTTPException(
            status_code=400,
            detail="Invalid recruiter ID"
        )

    new_job = Job(
        recruiter_id=owner_id,
        title=job.title,
        skills=job.skills,
        experience=job.experience,
        description=job.description,
        status=job.status or "active"
    )

    db.add(new_job)
    db.commit()
    db.refresh(new_job)

    return new_job


@router.get("/my")
def get_my_jobs(
    current_user: User = Depends(require_role("recruiter", "admin")),
    db: Session = Depends(get_db)
):
    """Get only the jobs created by the currently logged-in recruiter."""
    query = db.query(Job)
    if current_user.role.lower() != "admin":
        query = query.filter(Job.recruiter_id == current_user.id)

    jobs = query.order_by(Job.id.desc()).all()

    return {
        "total": len(jobs),
        "jobs": jobs
    }


@router.get("/{job_id}", response_model=JobResponse)
def get_job(
    job_id: int,
    current_user: Optional[User] = Depends(get_optional_current_user),
    db: Session = Depends(get_db)
):
    """Get a specific job by ID"""
    job = db.query(Job).filter(Job.id == job_id).first()

    if not job:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    if current_user and current_user.role.lower() == "recruiter":
        _verify_job_owner(job, current_user)

    return job


@router.get("/")
def get_all_jobs(
    current_user: Optional[User] = Depends(get_optional_current_user),
    db: Session = Depends(get_db)
):
    """Get jobs (scoped to creator if requested by an authenticated recruiter)."""
    query = db.query(Job)
    if current_user and current_user.role.lower() == "recruiter":
        query = query.filter(Job.recruiter_id == current_user.id)

    jobs = query.order_by(Job.id.desc()).all()

    return {
        "total": len(jobs),
        "jobs": jobs
    }


@router.put("/{job_id}", response_model=JobResponse)
def update_job(
    job_id: int,
    job: JobCreate,
    current_user: User = Depends(require_role("recruiter", "admin")),
    db: Session = Depends(get_db)
):
    """Update a job posting (only by the recruiter who created it)."""
    existing_job = db.query(Job).filter(Job.id == job_id).first()

    if not existing_job:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    _verify_job_owner(existing_job, current_user)

    existing_job.title = job.title
    existing_job.skills = job.skills
    existing_job.experience = job.experience
    existing_job.description = job.description
    if job.status:
        existing_job.status = job.status

    db.commit()
    db.refresh(existing_job)

    return existing_job


@router.put("/{job_id}/close", response_model=JobResponse)
def close_job(
    job_id: int,
    current_user: User = Depends(require_role("recruiter", "admin")),
    db: Session = Depends(get_db)
):
    """Close/reopen a job posting (only by the recruiter who created it)."""
    existing_job = db.query(Job).filter(Job.id == job_id).first()
    if not existing_job:
        raise HTTPException(status_code=404, detail="Job not found")

    _verify_job_owner(existing_job, current_user)

    existing_job.status = "closed" if existing_job.status == "active" else "active"
    db.commit()
    db.refresh(existing_job)
    return existing_job


@router.delete("/{job_id}")
def delete_job(
    job_id: int,
    current_user: User = Depends(require_role("recruiter", "admin")),
    db: Session = Depends(get_db)
):
    """Soft-delete a job posting (only by the recruiter who created it)."""
    job = db.query(Job).filter(Job.id == job_id).first()

    if not job:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    _verify_job_owner(job, current_user)

    job.status = "deleted"
    db.commit()
    db.refresh(job)

    return {
        "message": f"Job '{job.title}' deleted successfully",
        "job_id": job_id,
        "status": job.status
    }
