from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.job import Job
from app.schemas.job import JobCreate, JobResponse


router = APIRouter()


@router.post("/", response_model=JobResponse)
def create_job(
    job: JobCreate,
    db: Session = Depends(get_db)
):

    # Check recruiter
    if job.recruiter_id <= 0:
        raise HTTPException(
            status_code=400,
            detail="Invalid recruiter ID"
        )

    # Create job
    new_job = Job(
        recruiter_id=job.recruiter_id,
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


@router.get("/{job_id}", response_model=JobResponse)
def get_job(
    job_id: int,
    db: Session = Depends(get_db)
):
    """Get a specific job by ID"""
    
    job = db.query(Job).filter(Job.id == job_id).first()
    
    if not job:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )
    
    return job


@router.get("/")
def get_all_jobs(db: Session = Depends(get_db)):
    """Get all jobs"""
    
    jobs = db.query(Job).order_by(Job.id.desc()).all()
    
    return {
        "total": len(jobs),
        "jobs": jobs
    }


@router.put("/{job_id}", response_model=JobResponse)
def update_job(
    job_id: int,
    job: JobCreate,
    db: Session = Depends(get_db)
):
    """Update a job posting"""
    
    existing_job = db.query(Job).filter(Job.id == job_id).first()
    
    if not existing_job:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )
    
    # Update fields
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
    db: Session = Depends(get_db)
):
    """Close a job posting"""
    existing_job = db.query(Job).filter(Job.id == job_id).first()
    if not existing_job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    # Toggle or set to closed
    existing_job.status = "closed" if existing_job.status == "active" else "active"
    db.commit()
    db.refresh(existing_job)
    return existing_job


@router.delete("/{job_id}")
def delete_job(
    job_id: int,
    db: Session = Depends(get_db)
):
    """Delete a job posting"""
    from app.models.application import Application
    
    job = db.query(Job).filter(Job.id == job_id).first()
    
    if not job:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )
    
    # Delete associated applications first to prevent FK constraint error
    db.query(Application).filter(Application.job_id == job_id).delete()
    db.delete(job)
    db.commit()
    
    return {
        "message": f"Job '{job.title}' deleted successfully",
        "job_id": job_id
    }