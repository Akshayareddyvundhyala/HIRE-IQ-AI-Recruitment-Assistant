from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.user import User
from app.models.job import Job
from app.models.application import Application
from app.models.resume import Resume
from app.core.deps import require_role

router = APIRouter(dependencies=[Depends(require_role("admin"))])


# ============ CANDIDATE MANAGEMENT ============

@router.get("/candidates")
def get_all_candidates(db: Session = Depends(get_db)):
    """Admin: Get all candidates"""
    
    candidates = db.query(User).filter(User.role == "candidate").all()
    
    return {
        "total": len(candidates),
        "candidates": [
            {
                "id": c.id,
                "name": c.name,
                "email": c.email,
                "role": c.role
            }
            for c in candidates
        ]
    }


@router.get("/candidates/{candidate_id}")
def get_candidate_details(candidate_id: int, db: Session = Depends(get_db)):
    """Admin: Get candidate details with resumes and applications"""
    
    candidate = db.query(User).filter(
        User.id == candidate_id,
        User.role == "candidate"
    ).first()
    
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    
    resumes = db.query(Resume).filter(Resume.user_id == candidate_id).all()
    applications = db.query(Application).filter(Application.candidate_id == candidate_id).all()
    
    return {
        "id": candidate.id,
        "name": candidate.name,
        "email": candidate.email,
        "role": candidate.role,
        "total_resumes": len(resumes),
        "total_applications": len(applications),
        "resumes": [
            {
                "id": r.id,
                "file_path": r.file_path
            }
            for r in resumes
        ],
        "applications": [
            {
                "id": a.id,
                "job_id": a.job_id,
                "status": a.status,
                "match_score": a.match_score,
                "ats_score": a.ats_score
            }
            for a in applications
        ]
    }


@router.delete("/candidates/{candidate_id}")
def delete_candidate(candidate_id: int, db: Session = Depends(get_db)):
    """Admin: Delete a candidate"""
    
    candidate = db.query(User).filter(
        User.id == candidate_id,
        User.role == "candidate"
    ).first()
    
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    
    db.query(Application).filter(
        Application.candidate_id == candidate_id
    ).delete(synchronize_session=False)
    db.query(Resume).filter(
        Resume.user_id == candidate_id
    ).delete(synchronize_session=False)
    db.delete(candidate)
    db.commit()
    
    return {"message": f"Candidate {candidate.name} deleted successfully"}


# ============ RECRUITER MANAGEMENT ============

@router.get("/recruiters")
def get_all_recruiters(db: Session = Depends(get_db)):
    """Admin: Get all recruiters"""
    
    recruiters = db.query(User).filter(User.role == "recruiter").all()
    
    return {
        "total": len(recruiters),
        "recruiters": [
            {
                "id": r.id,
                "name": r.name,
                "email": r.email,
                "role": r.role
            }
            for r in recruiters
        ]
    }


@router.get("/recruiters/{recruiter_id}")
def get_recruiter_details(recruiter_id: int, db: Session = Depends(get_db)):
    """Admin: Get recruiter details with their jobs"""
    
    recruiter = db.query(User).filter(
        User.id == recruiter_id,
        User.role == "recruiter"
    ).first()
    
    if not recruiter:
        raise HTTPException(status_code=404, detail="Recruiter not found")
    
    jobs = db.query(Job).filter(Job.recruiter_id == recruiter_id).all()
    
    total_applications = 0
    for job in jobs:
        app_count = db.query(Application).filter(Application.job_id == job.id).count()
        total_applications += app_count
    
    return {
        "id": recruiter.id,
        "name": recruiter.name,
        "email": recruiter.email,
        "role": recruiter.role,
        "total_jobs_posted": len(jobs),
        "total_applications_received": total_applications,
        "jobs": [
            {
                "id": j.id,
                "title": j.title,
                "skills": j.skills,
                "experience": j.experience
            }
            for j in jobs
        ]
    }


@router.delete("/recruiters/{recruiter_id}")
def delete_recruiter(recruiter_id: int, db: Session = Depends(get_db)):
    """Admin: Delete a recruiter"""
    
    recruiter = db.query(User).filter(
        User.id == recruiter_id,
        User.role == "recruiter"
    ).first()
    
    if not recruiter:
        raise HTTPException(status_code=404, detail="Recruiter not found")
    
    recruiter_jobs = db.query(Job.id).filter(Job.recruiter_id == recruiter_id).all()
    job_ids = [job_id for (job_id,) in recruiter_jobs]
    if job_ids:
        db.query(Application).filter(
            Application.job_id.in_(job_ids)
        ).delete(synchronize_session=False)
        db.query(Job).filter(
            Job.recruiter_id == recruiter_id
        ).delete(synchronize_session=False)
    db.delete(recruiter)
    db.commit()
    
    return {"message": f"Recruiter {recruiter.name} deleted successfully"}


# ============ JOB MANAGEMENT ============

@router.get("/jobs")
def get_all_jobs(db: Session = Depends(get_db)):
    """Admin: Get all job postings"""
    
    jobs = db.query(Job).all()
    
    result = []
    for job in jobs:
        recruiter = db.query(User).filter(User.id == job.recruiter_id).first()
        app_count = db.query(Application).filter(Application.job_id == job.id).count()
        
        result.append({
            "id": job.id,
            "title": job.title,
            "skills": job.skills,
            "experience": job.experience,
            "description": job.description,
            "recruiter_id": job.recruiter_id,
            "recruiter_name": recruiter.name if recruiter else "Unknown",
            "total_applications": app_count,
            "status": job.status
        })
    
    return {
        "total": len(jobs),
        "jobs": result
    }


@router.get("/jobs/{job_id}")
def get_job_details(job_id: int, db: Session = Depends(get_db)):
    """Admin: Get job details with applications"""
    
    job = db.query(Job).filter(Job.id == job_id).first()
    
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    recruiter = db.query(User).filter(User.id == job.recruiter_id).first()
    applications = db.query(Application).filter(Application.job_id == job_id).all()
    
    return {
        "id": job.id,
        "title": job.title,
        "skills": job.skills,
        "experience": job.experience,
        "description": job.description,
        "recruiter_id": job.recruiter_id,
        "recruiter_name": recruiter.name if recruiter else "Unknown",
        "total_applications": len(applications),
        "applications": [
            {
                "id": a.id,
                "candidate_id": a.candidate_id,
                "status": a.status,
                "match_score": a.match_score,
                "ats_score": a.ats_score
            }
            for a in applications
        ]
    }


@router.delete("/jobs/{job_id}")
def delete_job(job_id: int, db: Session = Depends(get_db)):
    """Admin: Soft-delete a job posting"""
    
    job = db.query(Job).filter(Job.id == job_id).first()
    
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    job.status = "deleted"
    db.commit()
    db.refresh(job)
    
    return {
        "message": f"Job '{job.title}' moved to Deleted",
        "status": job.status
    }
