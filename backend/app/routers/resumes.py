import os
import shutil

from fastapi import APIRouter, Depends, File, UploadFile, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.resume import Resume
from app.models.job import Job
from app.services.resume_parser import extract_text
from app.ai.analyzer import analyze_resume, recommend_jobs_for_resume


router = APIRouter()

UPLOAD_DIR = "uploads"

os.makedirs(UPLOAD_DIR, exist_ok=True)


# =========================
# UPLOAD RESUME
# =========================

@router.post("/upload")
def upload_resume(
    user_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    # Check file type
    allowed_extensions = [".pdf", ".doc", ".docx"]

    file_extension = os.path.splitext(file.filename)[1].lower()

    if file_extension not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail="Only PDF, DOC, and DOCX files are allowed"
        )

    # Create file path
    file_path = os.path.join(UPLOAD_DIR, file.filename)

    # Save uploaded file
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Save information in database
    new_resume = Resume(
        user_id=user_id,
        filename=file.filename,
        file_path=file_path
    )

    db.add(new_resume)
    db.commit()
    db.refresh(new_resume)

    return {
        "message": "Resume uploaded successfully",
        "resume_id": new_resume.id,
        "filename": new_resume.filename,
        "file_path": new_resume.file_path
    }


# =========================
# ANALYZE RESUME
# =========================

@router.post("/{resume_id}/analyze")
def analyze_uploaded_resume(
    resume_id: int,
    job_description: str,
    db: Session = Depends(get_db)
):

    # Find resume
    resume = db.query(Resume).filter(
        Resume.id == resume_id
    ).first()

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Resume not found"
        )

    # Extract text from resume
    resume_text = extract_text(resume.file_path)

    if not resume_text:
        raise HTTPException(
            status_code=400,
            detail="Could not extract text from resume"
        )

    # Analyze resume
    analysis = analyze_resume(
        resume_text,
        job_description
    )

    return {
        "resume_id": resume.id,
        "filename": resume.filename,
        "analysis": analysis
    }


# =========================
# MATCH RESUME WITH JOB
# =========================

@router.post("/{resume_id}/match/{job_id}")
def match_resume_with_job(
    resume_id: int,
    job_id: int,
    db: Session = Depends(get_db)
):

    # Find resume
    resume = db.query(Resume).filter(
        Resume.id == resume_id
    ).first()

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Resume not found"
        )

    # Find job
    job = db.query(Job).filter(
        Job.id == job_id
    ).first()

    if not job:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    # Extract resume text
    resume_text = extract_text(resume.file_path)

    if not resume_text:
        raise HTTPException(
            status_code=400,
            detail="Could not extract text from resume"
        )

    # Combine job information
    job_text = f"""
    {job.title}
    {job.skills}
    {job.experience}
    {job.description}
    """

    # Analyze resume against job
    analysis = analyze_resume(
        resume_text,
        job_text
    )

    return {
        "resume_id": resume.id,
        "job_id": job.id,
        "job_title": job.title,
        "candidate_match": analysis
    }


# =========================
# RECOMMENDED JOBS FOR RESUME
# =========================

@router.get("/{resume_id}/recommended-jobs")
def get_recommended_jobs(
    resume_id: int,
    db: Session = Depends(get_db)
):
    """
    Recommend only active jobs that match the uploaded resume's skills and experience.
    """
    resume = db.query(Resume).filter(
        Resume.id == resume_id
    ).first()

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Resume not found"
        )

    if not os.path.exists(resume.file_path):
        raise HTTPException(
            status_code=404,
            detail="Resume file not found on server"
        )

    try:
        resume_text = extract_text(resume.file_path)
    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail=str(exc)
        )

    if not resume_text:
        raise HTTPException(
            status_code=400,
            detail="Could not extract text from resume"
        )

    jobs = db.query(Job).filter(Job.status == "active").order_by(Job.id.desc()).all()
    recommendations = recommend_jobs_for_resume(resume_text, jobs)

    return {
        "resume_id": resume.id,
        "filename": resume.filename,
        **recommendations
    }