from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.application import Application
from app.models.resume import Resume
from app.models.job import Job
from app.services.resume_parser import extract_text
from app.ai.analyzer import analyze_resume, generate_match_explanation

router = APIRouter()


@router.post("/apply")
def apply_for_job(
    candidate_id: int,
    resume_id: int,
    job_id: int,
    db: Session = Depends(get_db)
):

    # Check resume
    resume = db.query(Resume).filter(
        Resume.id == resume_id,
        Resume.user_id == candidate_id
    ).first()

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Resume not found for this candidate"
        )

    # Check job
    job = db.query(Job).filter(
        Job.id == job_id
    ).first()

    if not job:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    if (job.status or "active").lower() != "active":
        raise HTTPException(
            status_code=400,
            detail="This job is no longer accepting applications"
        )

    # Check duplicate application
    existing_application = db.query(Application).filter(
        Application.candidate_id == candidate_id,
        Application.job_id == job_id
    ).first()

    if existing_application:
        raise HTTPException(
            status_code=400,
            detail="Already applied for this job"
        )

    # Extract resume text
    resume_text = extract_text(resume.file_path)

    # Prepare job description
    job_text = f"""
    {job.title}
    {job.skills}
    {job.experience}
    {job.description}
    """

    # Analyze resume
    analysis = analyze_resume(
        resume_text,
        job_text
    )
    
    # Generate AI explanation
    explanation = generate_match_explanation(analysis)

    # Create application
    new_application = Application(
        candidate_id=candidate_id,
        resume_id=resume_id,
        job_id=job_id,
        match_score=analysis["match_score"],
        ats_score=analysis["ats_score"],
        explanation=explanation,
        status="applied"
    )

    db.add(new_application)
    db.commit()
    db.refresh(new_application)

    return {
        "message": "Application submitted successfully",
        "application_id": new_application.id,
        "candidate_id": candidate_id,
        "job_id": job_id,
        "match_score": analysis["match_score"],
        "ats_score": analysis["ats_score"],
        "status": new_application.status
    }


@router.get("/explanation/{application_id}")
def get_application_explanation(
    application_id: int,
    db: Session = Depends(get_db)
):
    """
    Get AI explanation for why a candidate received their match score.
    Returns structured explanation with matching skills, missing skills,
    strengths, and recommendation based on actual analysis.
    """
    
    application = db.query(Application).filter(
        Application.id == application_id
    ).first()
    
    if not application:
        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )
    
    if not application.explanation:
        raise HTTPException(
            status_code=404,
            detail="Explanation not available for this application"
        )
    
    return {
        "application_id": application_id,
        "explanation": application.explanation
    }