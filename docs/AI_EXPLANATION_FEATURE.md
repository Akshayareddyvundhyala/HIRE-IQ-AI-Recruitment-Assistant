# AI Explanation Feature

## Overview
The AI Explanation feature provides transparent, data-driven explanations for why candidates receive specific match scores. This helps recruiters make informed hiring decisions and helps candidates understand their application results.

## How It Works

### 1. Automatic Generation
When a candidate applies for a job, the system:
- Extracts text from the resume
- Analyzes the resume against the job description
- Calculates match scores (TF-IDF similarity + skill matching)
- Generates a structured explanation
- Stores the explanation with the application

### 2. Explanation Components

The explanation includes:

#### Match Score & ATS Score
- **Match Score**: TF-IDF cosine similarity (0-100%)
- **ATS Score**: Weighted combination of match score (60%) and skill matching (40%)

#### Skill Analysis
- **Matching Skills**: Skills present in both resume and job requirements
- **Missing Skills**: Required skills not found in the resume
- **Resume Skills**: All technical skills detected in the resume
- **Required Skills**: All technical skills mentioned in the job description

#### Strengths
Automatically identified based on:
- Skill alignment percentage (excellent/strong/moderate)
- Content similarity level
- Additional skills beyond requirements

#### AI Recommendation
Generated based on:
- ATS score thresholds
- Number of missing skills
- Skill match percentage

Recommendation categories:
- **Excellent match** (ATS ≥ 75%, ≤1 missing skill)
- **Good match** (ATS ≥ 60%, ≤2 missing skills)
- **Fair match** (ATS ≥ 45%, ≥40% skill match)
- **Moderate match** (≥60% skill match)
- **Limited match** (below thresholds)

## API Endpoints

### 1. Get Explanation for Specific Application

```http
GET /applications/explanation/{application_id}
```

**Response:**
```json
{
  "application_id": 123,
  "explanation": {
    "match_score": 78.5,
    "ats_score": 74.2,
    "matching_skills": ["python", "react", "sql", "fastapi"],
    "missing_skills": ["aws", "docker"],
    "resume_skills": ["python", "react", "sql", "fastapi", "git", "postgresql"],
    "required_skills": ["python", "react", "sql", "fastapi", "aws", "docker"],
    "strengths": [
      "Strong technical skill overlap with most requirements",
      "Moderate content relevance to job description",
      "Candidate has 2 additional technical skill(s) beyond requirements"
    ],
    "recommendation": "Good match for this position. The candidate meets most technical requirements but may need training or experience in a few areas."
  }
}
```

### 2. Get Applicants with Explanations

```http
GET /applicants/job/{job_id}?include_explanation=true
```

**Query Parameters:**
- `include_explanation` (optional): Set to `true` to include explanation data

**Response:**
```json
{
  "job_id": 1,
  "total_applicants": 5,
  "applicants": [
    {
      "application_id": 123,
      "candidate_id": 45,
      "resume_id": 67,
      "match_score": 78.5,
      "ats_score": 74.2,
      "status": "applied",
      "explanation": {
        "match_score": 78.5,
        "ats_score": 74.2,
        "matching_skills": ["python", "react"],
        "missing_skills": ["aws"],
        "strengths": ["Strong technical skill overlap"],
        "recommendation": "Good match for this position..."
      }
    }
  ]
}
```

### 3. Get Ranked Candidates with Explanations

```http
GET /ranking/job/{job_id}?include_explanation=true
```

**Query Parameters:**
- `include_explanation` (optional): Set to `true` to include explanation data

**Response:**
```json
{
  "job_id": 1,
  "total_candidates": 5,
  "ranking": [
    {
      "rank": 1,
      "application_id": 123,
      "candidate_id": 45,
      "resume_id": 67,
      "match_score": 85.2,
      "ats_score": 82.1,
      "status": "shortlisted",
      "explanation": {
        "matching_skills": ["python", "react", "sql", "fastapi", "aws"],
        "missing_skills": ["docker"],
        "recommendation": "Excellent match for this position..."
      }
    }
  ]
}
```

## Database Schema

### Application Model Extension

```python
class Application(Base):
    __tablename__ = "applications"
    
    id = Column(Integer, primary_key=True)
    candidate_id = Column(Integer, ForeignKey("users.id"))
    resume_id = Column(Integer, ForeignKey("resumes.id"))
    job_id = Column(Integer, ForeignKey("jobs.id"))
    match_score = Column(Float)
    ats_score = Column(Float)
    explanation = Column(JSON)  # NEW: Stores explanation data
    status = Column(String(50))
```

## Migration

To add the explanation column to existing databases:

```bash
cd backend
python migrations/add_explanation_column.py
```

Or initialize fresh database:

```bash
cd backend
python -m app.database.init_db
```

## Usage Examples

### For Recruiters

**View applicant with explanation:**
```javascript
// Fetch applicant details
const response = await fetch(`/applicants/job/1?include_explanation=true`);
const data = await response.json();

// Display explanation
data.applicants.forEach(applicant => {
  console.log(`Candidate ${applicant.candidate_id}`);
  console.log(`Match Score: ${applicant.match_score}%`);
  console.log(`Recommendation: ${applicant.explanation.recommendation}`);
  console.log(`Matching Skills: ${applicant.explanation.matching_skills.join(', ')}`);
  console.log(`Missing Skills: ${applicant.explanation.missing_skills.join(', ')}`);
});
```

**View specific application explanation:**
```javascript
const response = await fetch(`/applications/explanation/123`);
const { explanation } = await response.json();

// Display detailed explanation
console.log(`ATS Score: ${explanation.ats_score}%`);
console.log('Strengths:');
explanation.strengths.forEach(s => console.log(`  • ${s}`));
console.log(`Recommendation: ${explanation.recommendation}`);
```

### For Candidates

```javascript
// After applying, get explanation
const response = await fetch(`/applications/explanation/${application_id}`);
const { explanation } = await response.json();

// Show why they got their score
console.log(`Your Match Score: ${explanation.match_score}%`);
console.log(`Skills You Have: ${explanation.matching_skills.join(', ')}`);
console.log(`Skills to Develop: ${explanation.missing_skills.join(', ')}`);
```

## Testing

Run the test suite:

```bash
cd backend
python test_explanation_feature.py
```

This tests:
- Basic explanation generation
- Edge cases (no skills, perfect match)
- Recommendation accuracy
- All explanation components

## Key Features

✅ **Data-Driven**: Uses actual resume analysis, not hardcoded responses
✅ **Transparent**: Shows exactly which skills match/missing
✅ **Actionable**: Provides clear recommendations
✅ **Non-Breaking**: Existing functionality unchanged
✅ **Optional**: Explanation can be included or excluded via API parameters
✅ **Stored**: Explanations saved with application for historical reference

## Integration with Existing System

The feature integrates seamlessly:
- ✅ Uses existing `analyze_resume()` function
- ✅ Uses existing TF-IDF matching
- ✅ Uses existing skill extraction
- ✅ Adds new `generate_match_explanation()` function
- ✅ Extends Application model with JSON column
- ✅ Adds new API endpoints
- ✅ Existing endpoints remain unchanged
- ✅ Optional parameter to include explanations

## Future Enhancements

Potential improvements:
1. More granular skill categories (frontend, backend, cloud, etc.)
2. Experience level matching
3. Industry-specific recommendations
4. Customizable explanation templates
5. Multi-language support
