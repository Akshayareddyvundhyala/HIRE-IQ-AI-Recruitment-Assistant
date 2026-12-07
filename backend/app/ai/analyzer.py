import re
from datetime import datetime

from app.ai.matcher import calculate_match_score


SKILLS = [
    # Programming Languages
    "python",
    "java",
    "javascript",
    "typescript",
    "c",
    "c++",
    "c#",
    "go",
    "rust",
    "php",
    "ruby",
    "swift",
    "kotlin",
    "bash",
    # Frontend & UI
    "html",
    "css",
    "react",
    "react.js",
    "react hooks",
    "next.js",
    "vue",
    "angular",
    "tailwind css",
    "bootstrap",
    "responsive web design",
    "ui/ux",
    "figma",
    # Backend & APIs
    "fastapi",
    "django",
    "flask",
    "node.js",
    "express",
    "spring boot",
    "rest api",
    "rest api integration",
    "api development",
    "backend development",
    "graphql",
    "sqlalchemy",
    "pydantic",
    "authentication",
    "jwt",
    "json",
    # Databases
    "sql",
    "mysql",
    "postgresql",
    "mongodb",
    "redis",
    "sqlite",
    "oracle",
    "firebase",
    "database design",
    # Data Science & AI
    "machine learning",
    "deep learning",
    "artificial intelligence",
    "data science",
    "data visualization",
    "statistics",
    "pandas",
    "numpy",
    "scikit-learn",
    "tensorflow",
    "pytorch",
    "matplotlib",
    "seaborn",
    "jupyter notebook",
    "feature engineering",
    "regression",
    "classification",
    "clustering",
    "nlp",
    "computer vision",
    "power bi",
    "tableau",
    "excel",
    # Cloud & DevOps
    "aws",
    "aws ec2",
    "aws s3",
    "azure",
    "gcp",
    "google cloud",
    "cloud computing",
    "docker",
    "kubernetes",
    "jenkins",
    "ci/cd",
    "terraform",
    "ansible",
    "github actions",
    "infrastructure as code",
    "linux",
    "git",
    "github",
    # Cybersecurity
    "cybersecurity",
    "network security",
    "vulnerability assessment",
    "threat detection",
    "incident response",
    "siem",
    "firewall",
    "tcp/ip",
    "windows security",
    "wireshark",
    "nmap",
    "penetration testing",
    "ethical hacking",
    "owasp",
    "cryptography",
]

SKILL_ALIASES = {
    "react.js": ["react.js", "reactjs", "react"],
    "node.js": ["node.js", "nodejs", "node"],
    "next.js": ["next.js", "nextjs"],
    "scikit-learn": ["scikit-learn", "sklearn"],
    "ci/cd": ["ci/cd", "cicd"],
    "rest api": ["rest api", "restful api", "restful apis", "rest apis"],
    "rest api integration": ["rest api integration", "rest api", "restful api"],
    "ui/ux": ["ui/ux", "ui ux"],
    "excel": ["excel", "microsoft excel", "ms excel"],
    "google cloud": ["google cloud", "gcp"],
}


def _skill_in_text(skill: str, text_lower: str) -> bool:
    """Check if a skill (or known alias) appears in lowercased text with safe boundaries."""
    normalized = skill.lower().strip()
    if not normalized:
        return False

    variants = list(SKILL_ALIASES.get(normalized, [normalized]))
    if normalized.endswith(".js") and normalized[:-3] not in variants:
        variants.append(normalized[:-3])

    for variant in variants:
        pattern = r"(?<![a-z0-9])" + re.escape(variant) + r"(?![a-z0-9])"
        if re.search(pattern, text_lower):
            return True
    return False


def extract_skills(text: str):
    text_lower = text.lower()

    found_skills = []

    for skill in SKILLS:
        if _skill_in_text(skill, text_lower):
            found_skills.append(skill)

    return found_skills


def extract_experience_years(resume_text: str):
    """
    Estimate total years of work experience from resume text.
    Returns (years_float_or_none, human_readable_label).
    """
    text_lower = resume_text.lower()

    # 1. Explicit "X years of experience" / "Experience: X+ years"
    explicit_patterns = [
        r"(\d+(?:\.\d+)?)\s*\+?\s*(?:years?|yrs?)\s*(?:of\s+)?(?:experience|exp|work\s+experience)",
        r"(?:experience|exp)\s*[:\-–]?\s*(\d+(?:\.\d+)?)\s*\+?\s*(?:years?|yrs?)",
    ]
    explicit_years = []
    for pattern in explicit_patterns:
        for match in re.finditer(pattern, text_lower):
            val = float(match.group(1))
            if 0 <= val <= 45:
                explicit_years.append(val)

    if explicit_years:
        years = max(explicit_years)
        label = f"{years:g}+ years" if "+" in text_lower else f"{years:g} years"
        return years, label

    # 2. Look for work-history date ranges only inside an Experience section
    exp_section_match = re.search(
        r"(?:work\s+experience|professional\s+experience|employment\s+history|experience)\s*\n(.*?)(?:\n(?:education|projects|skills|certifications|publications)\b|\Z)",
        text_lower,
        flags=re.DOTALL,
    )
    if exp_section_match:
        exp_block = exp_section_match.group(1)
        current_year = datetime.now().year
        total_years = 0.0
        for start_s, end_s in re.findall(
            r"\b(19\d{2}|20\d{2})\s*[-–—to]+\s*(19\d{2}|20\d{2}|present|current)\b",
            exp_block,
        ):
            start_y = int(start_s)
            end_y = current_year if end_s in ("present", "current") else int(end_s)
            if 1970 <= start_y <= current_year and start_y <= end_y <= current_year + 1:
                total_years += max(0.5, float(end_y - start_y))
        if total_years > 0:
            total_years = min(total_years, 45.0)
            return total_years, f"{total_years:g} years"

    # 3. Fresher / student indicators
    if any(
        kw in text_lower
        for kw in ["fresher", "student", "undergraduate", "b.tech", "b.e", "bachelor", "seeking an opportunity", "entry level", "entry-level"]
    ):
        return 0.0, "Fresher / 0 years"

    return 0.0, "Entry level / Not specified"


def parse_job_experience_range(exp_str: str):
    """Parse job experience requirement like '0-3years', '1–3 years', '3+ years', 'Fresher'."""
    if not exp_str:
        return None, None

    cleaned = exp_str.lower().strip()
    if "fresher" in cleaned or "entry" in cleaned:
        return 0.0, 1.0

    range_match = re.search(r"(\d+(?:\.\d+)?)\s*[-–—to]+\s*(\d+(?:\.\d+)?)", cleaned)
    if range_match:
        return float(range_match.group(1)), float(range_match.group(2))

    plus_match = re.search(r"(\d+(?:\.\d+)?)\s*\+", cleaned)
    if plus_match:
        return float(plus_match.group(1)), None

    single_match = re.search(r"(\d+(?:\.\d+)?)\s*(?:years?|yrs?)", cleaned)
    if single_match:
        val = float(single_match.group(1))
        return val, val

    return None, None


def calculate_experience_score(candidate_years: float, job_experience: str):
    """Score candidate experience alignment against job requirement."""
    min_exp, max_exp = parse_job_experience_range(job_experience)

    if min_exp is None:
        return 75.0, "Experience flexible"

    cand = 0.0 if candidate_years is None else candidate_years

    if cand >= min_exp:
        if max_exp is None or cand <= max_exp:
            return 100.0, "Matches required experience"
        return 85.0, "Exceeds required experience"

    gap = min_exp - cand
    if gap <= 1.0:
        return 65.0, f"Entry-level friendly ({job_experience})"
    return max(10.0, 65.0 - gap * 20.0), f"Requires {job_experience}"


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


def recommend_jobs_for_resume(resume_text: str, jobs: list):
    """
    Recommend only jobs relevant to a candidate's resume skills and experience.
    Returns extracted candidate metadata and sorted matching jobs.
    """
    resume_lower = resume_text.lower()
    candidate_skills = extract_skills(resume_text)
    candidate_years, candidate_exp_label = extract_experience_years(resume_text)

    active_jobs = [
        job for job in jobs
        if (getattr(job, "status", "active") or "active").lower() == "active"
    ]

    recommended = []

    for job in active_jobs:
        raw_skills = [s.strip() for s in (job.skills or "").split(",") if s.strip()]
        if not raw_skills:
            raw_skills = extract_skills(f"{job.title or ''} {job.description or ''}")

        matching_skills = [s for s in raw_skills if _skill_in_text(s, resume_lower)]
        missing_skills = [s for s in raw_skills if s not in matching_skills]

        skill_match_pct = (
            round((len(matching_skills) / len(raw_skills)) * 100, 2)
            if raw_skills
            else 0.0
        )

        job_text = f"{job.title or ''} {job.skills or ''} {job.experience or ''} {job.description or ''}"
        match_score = calculate_match_score(resume_text, job_text)

        min_exp, _ = parse_job_experience_range(job.experience or "")
        if min_exp is not None and (min_exp - candidate_years) > 2.0:
            # Skip roles whose minimum experience is far above candidate's experience
            continue

        exp_score, exp_label = calculate_experience_score(
            candidate_years, job.experience or ""
        )

        # Require meaningful skill/content relevance so unrelated jobs are filtered out
        if raw_skills:
            has_multi_skill_match = len(matching_skills) >= 2 and skill_match_pct >= 15.0
            has_short_list_match = (
                len(raw_skills) <= 4
                and len(matching_skills) >= 1
                and skill_match_pct >= 25.0
                and match_score >= 15.0
            )
            has_strong_content_match = len(matching_skills) >= 1 and match_score >= 25.0
            if not (has_multi_skill_match or has_short_list_match or has_strong_content_match):
                continue
        else:
            if match_score < 15.0:
                continue

        recommendation_score = round(
            (skill_match_pct * 0.55) + (match_score * 0.25) + (exp_score * 0.20),
            2,
        )

        recommended.append({
            "id": job.id,
            "recruiter_id": job.recruiter_id,
            "title": job.title,
            "skills": job.skills,
            "experience": job.experience,
            "description": job.description,
            "status": job.status,
            "recommendation_score": recommendation_score,
            "match_score": float(match_score),
            "skill_match_percentage": float(skill_match_pct),
            "experience_score": float(exp_score),
            "experience_match": exp_label,
            "matching_skills": matching_skills,
            "missing_skills": missing_skills,
        })

    recommended.sort(
        key=lambda j: (
            j["recommendation_score"],
            j["skill_match_percentage"],
            j["match_score"],
        ),
        reverse=True,
    )

    return {
        "candidate_skills": candidate_skills,
        "candidate_experience_years": candidate_years,
        "candidate_experience_label": candidate_exp_label,
        "total_active_jobs": len(active_jobs),
        "total_recommended": len(recommended),
        "recommended_jobs": recommended,
    }