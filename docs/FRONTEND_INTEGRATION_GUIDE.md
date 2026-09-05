# Frontend Integration Guide - AI Explanation Feature

## Overview
This guide shows how to integrate the AI Explanation feature into your React frontend.

## API Endpoints Available

### 1. Get Explanation for Specific Application
```javascript
GET /applications/explanation/{application_id}
```

### 2. Get Applicants with Explanations
```javascript
GET /applicants/job/{job_id}?include_explanation=true
```

### 3. Get Rankings with Explanations
```javascript
GET /ranking/job/{job_id}?include_explanation=true
```

## React Component Examples

### 1. Explanation Display Component

Create a reusable component to display explanations:

```javascript
// frontend/src/components/ExplanationCard/ExplanationCard.js
import React from 'react';
import './ExplanationCard.css';

const ExplanationCard = ({ explanation }) => {
  if (!explanation) return null;

  const {
    match_score,
    ats_score,
    matching_skills,
    missing_skills,
    strengths,
    recommendation
  } = explanation;

  return (
    <div className="explanation-card">
      <div className="score-section">
        <div className="score-item">
          <span className="score-label">Match Score</span>
          <span className="score-value">{match_score}%</span>
        </div>
        <div className="score-item">
          <span className="score-label">ATS Score</span>
          <span className="score-value">{ats_score}%</span>
        </div>
      </div>

      <div className="skills-section">
        <div className="skills-group">
          <h4>✓ Matching Skills</h4>
          <div className="skills-list">
            {matching_skills.map((skill, idx) => (
              <span key={idx} className="skill-badge skill-match">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {missing_skills.length > 0 && (
          <div className="skills-group">
            <h4>⚠ Missing Skills</h4>
            <div className="skills-list">
              {missing_skills.map((skill, idx) => (
                <span key={idx} className="skill-badge skill-missing">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {strengths.length > 0 && (
        <div className="strengths-section">
          <h4>💡 Strengths</h4>
          <ul>
            {strengths.map((strength, idx) => (
              <li key={idx}>{strength}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="recommendation-section">
        <h4>📋 AI Recommendation</h4>
        <p>{recommendation}</p>
      </div>
    </div>
  );
};

export default ExplanationCard;
```

### 2. CSS for Explanation Card

```css
/* frontend/src/components/ExplanationCard/ExplanationCard.css */
.explanation-card {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin: 20px 0;
}

.score-section {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e0e0e0;
}

.score-item {
  flex: 1;
  text-align: center;
}

.score-label {
  display: block;
  font-size: 14px;
  color: #666;
  margin-bottom: 5px;
}

.score-value {
  display: block;
  font-size: 32px;
  font-weight: bold;
  color: #2563eb;
}

.skills-section {
  margin: 20px 0;
}

.skills-group {
  margin-bottom: 15px;
}

.skills-group h4 {
  font-size: 16px;
  margin-bottom: 10px;
  color: #333;
}

.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-badge {
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
}

.skill-match {
  background-color: #dcfce7;
  color: #166534;
}

.skill-missing {
  background-color: #fee2e2;
  color: #991b1b;
}

.strengths-section {
  margin: 20px 0;
  padding: 15px;
  background-color: #f0f9ff;
  border-radius: 6px;
}

.strengths-section h4 {
  font-size: 16px;
  margin-bottom: 10px;
  color: #333;
}

.strengths-section ul {
  margin: 0;
  padding-left: 20px;
}

.strengths-section li {
  margin-bottom: 8px;
  color: #555;
}

.recommendation-section {
  margin-top: 20px;
  padding: 15px;
  background-color: #eff6ff;
  border-left: 4px solid #2563eb;
  border-radius: 4px;
}

.recommendation-section h4 {
  font-size: 16px;
  margin-bottom: 10px;
  color: #1e40af;
}

.recommendation-section p {
  margin: 0;
  color: #333;
  line-height: 1.6;
}
```

### 3. Recruiter Dashboard - View Applicant Explanation

```javascript
// frontend/src/pages/recruiter/ApplicantDetails.js
import React, { useState, useEffect } from 'react';
import ExplanationCard from '../../components/ExplanationCard/ExplanationCard';

const ApplicantDetails = ({ applicationId }) => {
  const [explanation, setExplanation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExplanation();
  }, [applicationId]);

  const fetchExplanation = async () => {
    try {
      const response = await fetch(
        `http://localhost:8000/applications/explanation/${applicationId}`
      );
      const data = await response.json();
      setExplanation(data.explanation);
    } catch (error) {
      console.error('Failed to fetch explanation:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading explanation...</div>;

  return (
    <div className="applicant-details">
      <h2>Candidate Explanation</h2>
      <ExplanationCard explanation={explanation} />
    </div>
  );
};

export default ApplicantDetails;
```

### 4. Recruiter Dashboard - Applicants List with Explanations

```javascript
// frontend/src/pages/recruiter/ApplicantsList.js
import React, { useState, useEffect } from 'react';
import ExplanationCard from '../../components/ExplanationCard/ExplanationCard';

const ApplicantsList = ({ jobId }) => {
  const [applicants, setApplicants] = useState([]);
  const [showExplanations, setShowExplanations] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplicants();
  }, [jobId, showExplanations]);

  const fetchApplicants = async () => {
    try {
      const response = await fetch(
        `http://localhost:8000/applicants/job/${jobId}?include_explanation=${showExplanations}`
      );
      const data = await response.json();
      setApplicants(data.applicants);
    } catch (error) {
      console.error('Failed to fetch applicants:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="applicants-list">
      <div className="header">
        <h2>Applicants</h2>
        <button onClick={() => setShowExplanations(!showExplanations)}>
          {showExplanations ? 'Hide' : 'Show'} Explanations
        </button>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="applicants-grid">
          {applicants.map((applicant) => (
            <div key={applicant.application_id} className="applicant-card">
              <div className="applicant-header">
                <h3>Candidate #{applicant.candidate_id}</h3>
                <div className="scores">
                  <span className="score">Match: {applicant.match_score}%</span>
                  <span className="score">ATS: {applicant.ats_score}%</span>
                </div>
              </div>

              {showExplanations && applicant.explanation && (
                <ExplanationCard explanation={applicant.explanation} />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ApplicantsList;
```

### 5. Candidate View - View Own Explanation

```javascript
// frontend/src/pages/candidate/ApplicationStatus.js
import React, { useState, useEffect } from 'react';
import ExplanationCard from '../../components/ExplanationCard/ExplanationCard';

const ApplicationStatus = ({ applicationId }) => {
  const [application, setApplication] = useState(null);
  const [explanation, setExplanation] = useState(null);

  useEffect(() => {
    fetchApplicationDetails();
  }, [applicationId]);

  const fetchApplicationDetails = async () => {
    try {
      // Fetch explanation
      const response = await fetch(
        `http://localhost:8000/applications/explanation/${applicationId}`
      );
      const data = await response.json();
      setExplanation(data.explanation);
    } catch (error) {
      console.error('Failed to fetch application details:', error);
    }
  };

  return (
    <div className="application-status">
      <h2>Your Application Status</h2>
      
      {explanation && (
        <>
          <div className="status-message">
            <h3>How well do you match?</h3>
            <p>Here's an explanation of your match score:</p>
          </div>
          
          <ExplanationCard explanation={explanation} />
          
          <div className="next-steps">
            <h3>What can you do?</h3>
            {explanation.missing_skills.length > 0 && (
              <div className="skills-to-develop">
                <p>Consider developing these skills to improve your match:</p>
                <ul>
                  {explanation.missing_skills.map((skill, idx) => (
                    <li key={idx}>{skill}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default ApplicationStatus;
```

### 6. API Service Layer (Recommended)

Create a centralized API service:

```javascript
// frontend/src/services/api.js
const API_BASE_URL = 'http://localhost:8000';

export const api = {
  // Get explanation for specific application
  async getApplicationExplanation(applicationId) {
    const response = await fetch(
      `${API_BASE_URL}/applications/explanation/${applicationId}`
    );
    if (!response.ok) throw new Error('Failed to fetch explanation');
    return response.json();
  },

  // Get applicants with optional explanations
  async getApplicants(jobId, includeExplanation = false) {
    const url = new URL(`${API_BASE_URL}/applicants/job/${jobId}`);
    if (includeExplanation) {
      url.searchParams.append('include_explanation', 'true');
    }
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch applicants');
    return response.json();
  },

  // Get rankings with optional explanations
  async getRankings(jobId, includeExplanation = false) {
    const url = new URL(`${API_BASE_URL}/ranking/job/${jobId}`);
    if (includeExplanation) {
      url.searchParams.append('include_explanation', 'true');
    }
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch rankings');
    return response.json();
  }
};
```

### 7. Usage with API Service

```javascript
import { api } from '../../services/api';

// In your component
const fetchData = async () => {
  try {
    const data = await api.getApplicants(jobId, true);
    setApplicants(data.applicants);
  } catch (error) {
    console.error('Error:', error);
  }
};
```

## Quick Integration Steps

1. **Copy the ExplanationCard component** to your components folder
2. **Copy the CSS** for styling
3. **Update your API calls** to use the new endpoints
4. **Add the `include_explanation=true`** parameter where needed
5. **Use the ExplanationCard component** to display results

## Testing

1. Create a job posting
2. Apply with a resume
3. View the applicant list with explanations enabled
4. Click on an applicant to see detailed explanation

## Environment Variables

Create a `.env` file in your frontend directory:

```env
REACT_APP_API_URL=http://localhost:8000
```

Update API calls to use:
```javascript
const API_URL = process.env.REACT_APP_API_URL;
```

## Error Handling

Always handle cases where explanations might not be available:

```javascript
{explanation ? (
  <ExplanationCard explanation={explanation} />
) : (
  <div className="no-explanation">
    Explanation not available for this application.
  </div>
)}
```

## Performance Considerations

- Only fetch explanations when needed (use `include_explanation` parameter)
- Cache explanation data to avoid repeated API calls
- Use loading states for better UX
- Consider pagination for large applicant lists

## Accessibility

The ExplanationCard component should be accessible:
- Use semantic HTML
- Include ARIA labels where appropriate
- Ensure proper color contrast
- Support keyboard navigation

## Next Steps

1. Implement the ExplanationCard component
2. Update your recruiter dashboard
3. Update your candidate view
4. Test with real data
5. Gather user feedback
6. Iterate on the UI/UX
