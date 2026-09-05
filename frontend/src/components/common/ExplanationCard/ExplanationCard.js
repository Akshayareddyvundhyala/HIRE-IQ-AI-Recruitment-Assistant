import React from 'react';
import './ExplanationCard.css';

/**
 * AI Match Explanation Card Component
 * Displays detailed AI-powered explanation of match scores
 */
const ExplanationCard = ({ explanation, showActions = false, onShortlist, onReject }) => {
  if (!explanation) {
    return (
      <div className="explanation-card">
        <div className="explanation-unavailable">
          <div className="unavailable-icon">🤖</div>
          <p>AI explanation is not available yet.</p>
        </div>
      </div>
    );
  }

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
      <div className="explanation-header">
        <h3 className="explanation-title">
          <span className="ai-icon">🤖</span>
          AI Match Explanation
        </h3>
      </div>

      {/* Scores Section */}
      <div className="explanation-scores">
        <div className="score-box">
          <div className="score-label">Match Score</div>
          <div className="score-value match-score">{match_score}%</div>
          <div className="score-bar">
            <div 
              className="score-bar-fill match" 
              style={{ width: `${match_score}%` }}
            ></div>
          </div>
        </div>
        <div className="score-box">
          <div className="score-label">ATS Score</div>
          <div className="score-value ats-score">{ats_score}%</div>
          <div className="score-bar">
            <div 
              className="score-bar-fill ats" 
              style={{ width: `${ats_score}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Matching Skills Section */}
      {matching_skills && matching_skills.length > 0 && (
        <div className="explanation-section">
          <h4 className="section-title">
            <span className="section-icon">✓</span>
            Matching Skills ({matching_skills.length})
          </h4>
          <div className="skills-grid">
            {matching_skills.map((skill, idx) => (
              <span key={idx} className="skill-badge skill-match">
                ✓ {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Missing Skills Section */}
      {missing_skills && missing_skills.length > 0 && (
        <div className="explanation-section">
          <h4 className="section-title">
            <span className="section-icon warning">⚠</span>
            Missing Skills ({missing_skills.length})
          </h4>
          <div className="skills-grid">
            {missing_skills.map((skill, idx) => (
              <span key={idx} className="skill-badge skill-missing">
                ⚠ {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Strengths Section */}
      {strengths && strengths.length > 0 && (
        <div className="explanation-section">
          <h4 className="section-title">
            <span className="section-icon">💡</span>
            Strengths
          </h4>
          <ul className="strengths-list">
            {strengths.map((strength, idx) => (
              <li key={idx} className="strength-item">
                {strength}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Recommendation Section */}
      {recommendation && (
        <div className="explanation-section recommendation-section">
          <h4 className="section-title">
            <span className="section-icon">📋</span>
            AI Recommendation
          </h4>
          <p className="recommendation-text">{recommendation}</p>
        </div>
      )}

      {/* Action Buttons (for recruiter view only) */}
      {showActions && (
        <div className="explanation-actions">
          <button className="btn-action btn-shortlist" onClick={onShortlist}>
            ✅ Shortlist Candidate
          </button>
          <button className="btn-action btn-reject" onClick={onReject}>
            ❌ Reject Candidate
          </button>
        </div>
      )}
    </div>
  );
};

export default ExplanationCard;
