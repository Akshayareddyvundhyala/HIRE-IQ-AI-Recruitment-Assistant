from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel, validator
from typing import List

from app.database.database import get_db
from app.models.application import Application
from app.models.user import User
from app.models.job import Job
from app.core.deps import require_role

router = APIRouter()


class CompareRequest(BaseModel):
    job_id: int
    application_ids: List[int]
    
    @validator('application_ids')
    def validate_application_ids(cls, v):
        if len(v) != 2:
            raise ValueError('Exactly two application IDs are required')
        if v[0] == v[1]:
            raise ValueError('Application IDs must be different')
        return v


@router.post("/compare")
def compare_candidates(
    request: CompareRequest,
    current_user: User = Depends(require_role("recruiter", "admin")),
    db: Session = Depends(get_db)
):
    """
    Compare two candidates who applied for the same job.
    Only the recruiter who created the job (or an admin) can compare its candidates.
    """
    
    # Validate job exists
    job = db.query(Job).filter(Job.id == request.job_id).first()
    if not job:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    if current_user.role.lower() != "admin" and job.recruiter_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. You can only compare candidates for jobs you created."
        )
    
    # Fetch both applications
    applications = db.query(Application).filter(
        Application.id.in_(request.application_ids)
    ).all()
    
    if len(applications) != 2:
        raise HTTPException(
            status_code=404,
            detail="One or more applications not found"
        )
    
    # Validate both applications belong to the selected job
    for app in applications:
        if app.job_id != request.job_id:
            raise HTTPException(
                status_code=400,
                detail=f"Application {app.id} does not belong to job {request.job_id}"
            )
    
    # Sort applications by the order they were requested
    app_map = {app.id: app for app in applications}
    app1 = app_map[request.application_ids[0]]
    app2 = app_map[request.application_ids[1]]
    
    # Fetch candidate details
    candidate1 = db.query(User).filter(User.id == app1.candidate_id).first()
    candidate2 = db.query(User).filter(User.id == app2.candidate_id).first()
    
    if not candidate1 or not candidate2:
        raise HTTPException(
            status_code=404,
            detail="One or more candidates not found"
        )
    
    # Extract explanation data if available
    def extract_explanation_data(application):
        """Extract skills and strengths from explanation JSON"""
        if not application.explanation:
            return {
                "matching_skills": [],
                "missing_skills": [],
                "strengths": [],
                "recommendation": "Explanation not available"
            }
        
        exp = application.explanation
        return {
            "matching_skills": exp.get("matching_skills", []),
            "missing_skills": exp.get("missing_skills", []),
            "strengths": exp.get("strengths", []),
            "recommendation": exp.get("recommendation", "")
        }
    
    exp1 = extract_explanation_data(app1)
    exp2 = extract_explanation_data(app2)
    
    # Calculate comparison metrics
    match_diff = round(app1.match_score - app2.match_score, 2)
    ats_diff = round(app1.ats_score - app2.ats_score, 2)
    
    # Determine stronger candidate using transparent rules
    # Priority: 1. Match Score, 2. ATS Score, 3. Missing Skills
    stronger_candidate = None
    comparison_reason = ""
    
    # Rule 1: Compare Match Scores (difference > 2% is significant)
    if abs(match_diff) > 2:
        if match_diff > 0:
            stronger_candidate = candidate1.name
            comparison_reason = f"{candidate1.name} has a higher Match Score ({app1.match_score}% vs {app2.match_score}%), indicating stronger alignment with job requirements."
        else:
            stronger_candidate = candidate2.name
            comparison_reason = f"{candidate2.name} has a higher Match Score ({app2.match_score}% vs {app1.match_score}%), indicating stronger alignment with job requirements."
    
    # Rule 2: Match scores are similar, compare ATS Scores
    elif abs(ats_diff) > 2:
        if ats_diff > 0:
            stronger_candidate = candidate1.name
            comparison_reason = f"Match Scores are similar. {candidate1.name} has a higher ATS Score ({app1.ats_score}% vs {app2.ats_score}%), suggesting better resume formatting and keyword optimization."
        else:
            stronger_candidate = candidate2.name
            comparison_reason = f"Match Scores are similar. {candidate2.name} has a higher ATS Score ({app2.ats_score}% vs {app1.ats_score}%), suggesting better resume formatting and keyword optimization."
    
    # Rule 3: Both scores are similar, compare missing skills
    else:
        missing1 = len(exp1["missing_skills"])
        missing2 = len(exp2["missing_skills"])
        
        if missing1 < missing2:
            stronger_candidate = candidate1.name
            comparison_reason = f"Both candidates have similar Match and ATS Scores. {candidate1.name} has fewer missing required skills ({missing1} vs {missing2})."
        elif missing2 < missing1:
            stronger_candidate = candidate2.name
            comparison_reason = f"Both candidates have similar Match and ATS Scores. {candidate2.name} has fewer missing required skills ({missing2} vs {missing1})."
        else:
            stronger_candidate = "Similar"
            comparison_reason = f"Both candidates show very similar screening results across all metrics. Manual recruiter review is recommended to assess qualitative factors."
    
    # Build response
    return {
        "job_id": request.job_id,
        "job_title": job.title,
        "candidate_a": {
            "name": candidate1.name,
            "candidate_id": candidate1.id,
            "application_id": app1.id,
            "match_score": app1.match_score,
            "ats_score": app1.ats_score,
            "status": app1.status,
            "matching_skills": exp1["matching_skills"],
            "missing_skills": exp1["missing_skills"],
            "strengths": exp1["strengths"],
            "recommendation": exp1["recommendation"],
            "has_explanation": bool(app1.explanation)
        },
        "candidate_b": {
            "name": candidate2.name,
            "candidate_id": candidate2.id,
            "application_id": app2.id,
            "match_score": app2.match_score,
            "ats_score": app2.ats_score,
            "status": app2.status,
            "matching_skills": exp2["matching_skills"],
            "missing_skills": exp2["missing_skills"],
            "strengths": exp2["strengths"],
            "recommendation": exp2["recommendation"],
            "has_explanation": bool(app2.explanation)
        },
        "comparison": {
            "match_score_difference": match_diff,
            "ats_score_difference": ats_diff,
            "stronger_candidate": stronger_candidate,
            "comparison_summary": comparison_reason
        }
    }
