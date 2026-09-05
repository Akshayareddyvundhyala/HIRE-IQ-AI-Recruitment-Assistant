import re

from app.ai.matcher import calculate_match_score


SKILLS = [
    "python",
    "java",
    "javascript",
    "react",
    "html",
    "css",
    "sql",
    "mysql",
    "postgresql",
    "mongodb",
    "fastapi",
    "django",
    "flask",
    "node.js",
    "express",
    "git",
    "github",
    "machine learning",
    "deep learning",
    "artificial intelligence",
    "data science",
    "pandas",
    "numpy",
    "scikit-learn",
    "tensorflow",
    "pytorch",
    "c",
    "c++",
]


def extract_skills(text: str):
    text_lower = text.lower()

    found_skills = []

    for skill in SKILLS:
        if re.search(r"\b" + re.escape(skill) + r"\b", text_lower):
            found_skills.append(skill)

    return found_skills


def analyze_resume(resume_text: str, job_description: str):

    # Extract skills from resume
    resume_skills = extract_skills(resume_text)

    # Extract skills from job description
    job_skills = extract_skills(job_description)

    # Find missing skills
    missing_skills = [
        skill for skill in job_skills
        if skill not in resume_skills
    ]

    # Calculate TF-IDF similarity
    match_score = calculate_match_score(
        resume_text,
        job_description
    )

    # Calculate ATS score
    if len(job_skills) > 0:
        skill_match_percentage = (
            (len(job_skills) - len(missing_skills))
            / len(job_skills)
        ) * 100
    else:
        skill_match_percentage = 0

    ats_score = round(
        (match_score * 0.6) +
        (skill_match_percentage * 0.4),
        2
    )

    return {
        "match_score": float(match_score),
        "ats_score": float(ats_score),
        "resume_skills": resume_skills,
        "required_skills": job_skills,
        "missing_skills": missing_skills
    }


def generate_match_explanation(analysis_result: dict):
    """
    Generate AI explanation for why a candidate received a particular match score.
    Uses actual analysis results to create structured, meaningful explanations.
    """
    match_score = analysis_result["match_score"]
    ats_score = analysis_result["ats_score"]
    resume_skills = analysis_result["resume_skills"]
    required_skills = analysis_result["required_skills"]
    missing_skills = analysis_result["missing_skills"]
    
    # Calculate matching skills
    matching_skills = [
        skill for skill in required_skills
        if skill in resume_skills
    ]
    
    # Calculate skill match percentage
    skill_match_percentage = (len(matching_skills) / len(required_skills) * 100) if required_skills else 0
    
    # Determine strengths based on actual data
    strengths = []
    
    if len(matching_skills) > 0:
        if skill_match_percentage >= 80:
            strengths.append("Excellent technical skill alignment with job requirements")
        elif skill_match_percentage >= 60:
            strengths.append("Strong technical skill overlap with most requirements")
        elif skill_match_percentage >= 40:
            strengths.append("Moderate technical skill match")
        else:
            strengths.append("Some relevant technical skills identified")
    
    if match_score >= 70:
        strengths.append("High content similarity between resume and job description")
    elif match_score >= 50:
        strengths.append("Moderate content relevance to job description")
    
    if len(resume_skills) > len(required_skills):
        extra_skills = len(resume_skills) - len(required_skills)
        strengths.append(f"Candidate has {extra_skills} additional technical skill(s) beyond requirements")
    
    # Generate recommendation based on ATS score (which combines both match_score and skill matching)
    missing_count = len(missing_skills)
    
    if ats_score >= 75 and missing_count <= 1:
        recommendation = "Excellent match for this position. The candidate demonstrates strong alignment with job requirements and possesses most or all required skills."
    elif ats_score >= 60 and missing_count <= 2:
        recommendation = "Good match for this position. The candidate meets most technical requirements but may need training or experience in a few areas."
    elif ats_score >= 45 and skill_match_percentage >= 40:
        recommendation = "Fair match for this position. The candidate has relevant experience but is missing several key skills. Consider for roles with training opportunities."
    elif skill_match_percentage >= 60:
        recommendation = "Moderate match. The candidate has most required skills but limited overall content alignment. Manual review recommended."
    else:
        recommendation = "Limited match for this position. Significant skill gaps exist. May be suitable for junior roles or with substantial training."
    
    # Handle edge cases
    if not required_skills:
        recommendation = "Unable to fully assess match - no specific skills listed in job requirements. Review based on overall experience."
    
    if not resume_skills and not matching_skills:
        recommendation = "Limited technical skills detected in resume. Manual review recommended."
    
    return {
        "match_score": match_score,
        "ats_score": ats_score,
        "matching_skills": matching_skills,
        "missing_skills": missing_skills,
        "resume_skills": resume_skills,
        "required_skills": required_skills,
        "strengths": strengths,
        "recommendation": recommendation
    }