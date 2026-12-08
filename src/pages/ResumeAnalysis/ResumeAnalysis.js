import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ResumeAnalysis.css';
import {
  overallScores,
  candidateInfo,
  skills,
  experience,
  education,
  projects,
  certificates,
  strengths,
  weaknesses,
  missingSkills,
  aiSuggestions
} from '../../data/resumeAnalysisData';

/**
 * Resume Analysis Page Component
 * Displays detailed AI evaluation of uploaded resume
 */
function ResumeAnalysis() {
  const navigate = useNavigate();
  const [notes, setNotes] = useState('');

  /**
   * Get skill level color
   */
  const getSkillColor = (level) => {
    switch (level) {
      case 'expert':
        return 'skill-expert';
      case 'advanced':
        return 'skill-advanced';
      case 'intermediate':
        return 'skill-intermediate';
      default:
        return 'skill-beginner';
    }
  };

  /**
   * Handle save notes
   */
  const handleSaveNotes = () => {
    console.log('Notes saved:', notes);
    alert('Notes saved successfully!');
  };

  /**
   * Handle clear notes
   */
  const handleClearNotes = () => {
    setNotes('');
  };

  /**
   * Handle shortlist candidate
   */
  const handleShortlist = () => {
    console.log('Candidate shortlisted');
    alert('Candidate has been shortlisted!');
    navigate('/candidate-ranking');
  };

  /**
   * Handle reject candidate
   */
  const handleReject = () => {
    console.log('Candidate rejected');
    alert('Candidate has been rejected.');
    navigate('/dashboard');
  };

  /**
   * Handle download report
   */
  const handleDownload = () => {
    console.log('Downloading report...');
    alert('Report download started (UI only)');
  };

  /**
   * Navigate back to dashboard
   */
  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div className="resume-analysis-page">
      {/* Page Header */}
      <div className="analysis-header">
        <div>
          <h1 className="analysis-title">Resume Analysis</h1>
          <p className="analysis-subtitle">
            View the detailed AI evaluation of the uploaded resume
          </p>
        </div>
        <button className="btn-back" onClick={handleBackToDashboard}>
          ← Back to Dashboard
        </button>
      </div>

      {/* Section 1: Overall Resume Score */}
      <section className="analysis-section">
        <h2 className="section-heading">Overall Resume Score</h2>
        <div className="score-cards-grid">
          {overallScores.map((score) => (
            <div key={score.id} className="score-card">
              <div className="score-icon" style={{ background: `${score.color}20` }}>
                {score.icon}
              </div>
              <h3 className="score-title">{score.title}</h3>
              <div className="score-percentage" style={{ color: score.color }}>
                {score.score}%
              </div>
              <p className="score-description">{score.description}</p>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${score.score}%`, background: score.color }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Candidate Information */}
      <section className="analysis-section">
        <h2 className="section-heading">Candidate Information</h2>
        <div className="candidate-info-card">
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Candidate Name</span>
              <span className="info-value">{candidateInfo.name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email</span>
              <span className="info-value">{candidateInfo.email}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Phone</span>
              <span className="info-value">{candidateInfo.phone}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Location</span>
              <span className="info-value">{candidateInfo.location}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Experience</span>
              <span className="info-value">{candidateInfo.experience}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Education</span>
              <span className="info-value">{candidateInfo.education}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Current Role</span>
              <span className="info-value">{candidateInfo.currentRole}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Expected Role</span>
              <span className="info-value">{candidateInfo.expectedRole}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Resume Status</span>
              <span className="status-badge status-warning">{candidateInfo.status}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Skills Analysis */}
      <section className="analysis-section">
        <h2 className="section-heading">Skills Analysis</h2>
        <div className="skills-container">
          {skills.map((skill, index) => (
            <span key={index} className={`skill-badge ${getSkillColor(skill.level)}`}>
              {skill.name}
            </span>
          ))}
        </div>
      </section>

      {/* Section 4: Experience Timeline */}
      <section className="analysis-section">
        <h2 className="section-heading">Experience Timeline</h2>
        <div className="timeline">
          {experience.map((exp) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3 className="timeline-company">{exp.company}</h3>
                <p className="timeline-position">{exp.position}</p>
                <p className="timeline-duration">{exp.duration}</p>
                <ul className="timeline-responsibilities">
                  {exp.responsibilities.map((resp, index) => (
                    <li key={index}>{resp}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Education */}
      <section className="analysis-section">
        <h2 className="section-heading">Education</h2>
        <div className="education-grid">
          {education.map((edu) => (
            <div key={edu.id} className="education-card">
              <div className="education-icon">🎓</div>
              <h3 className="education-degree">{edu.degree}</h3>
              <p className="education-college">{edu.college}</p>
              <p className="education-university">{edu.university}</p>
              <div className="education-footer">
                <span className="education-year">📅 {edu.year}</span>
                <span className="education-cgpa">📊 CGPA: {edu.cgpa}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 6: Projects */}
      <section className="analysis-section">
        <h2 className="section-heading">Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3 className="project-name">{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-technologies">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <span className="project-link">🔗 {project.github}</span>
                <span className="project-link">🌐 {project.demo}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 7: Certificates */}
      <section className="analysis-section">
        <h2 className="section-heading">Certificates</h2>
        <div className="certificates-grid">
          {certificates.map((cert) => (
            <div key={cert.id} className="certificate-card">
              <div className="certificate-icon">🏆</div>
              <h3 className="certificate-name">{cert.name}</h3>
              <p className="certificate-issuer">Issued by: {cert.issuedBy}</p>
              <p className="certificate-year">Year: {cert.year}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 8: Strengths */}
      <section className="analysis-section">
        <h2 className="section-heading">Strengths</h2>
        <div className="strengths-grid">
          {strengths.map((strength, index) => (
            <div key={index} className="strength-card">
              <span className="strength-icon">✓</span>
              <p className="strength-text">{strength}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 9: Weaknesses */}
      <section className="analysis-section">
        <h2 className="section-heading">Areas for Improvement</h2>
        <div className="weaknesses-grid">
          {weaknesses.map((weakness, index) => (
            <div key={index} className="weakness-card">
              <span className="weakness-icon">⚠</span>
              <p className="weakness-text">{weakness}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 10: Missing Skills */}
      <section className="analysis-section">
        <h2 className="section-heading">Missing Skills</h2>
        <div className="missing-skills-container">
          {missingSkills.map((skill, index) => (
            <span key={index} className="missing-skill-badge">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Section 11: AI Suggestions */}
      <section className="analysis-section">
        <h2 className="section-heading">AI Suggestions</h2>
        <div className="suggestions-grid">
          {aiSuggestions.map((suggestion) => (
            <div key={suggestion.id} className="suggestion-card">
              <span className="suggestion-icon">{suggestion.icon}</span>
              <div className="suggestion-content">
                <h3 className="suggestion-title">{suggestion.title}</h3>
                <p className="suggestion-description">{suggestion.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 12: Recruiter Notes */}
      <section className="analysis-section">
        <h2 className="section-heading">Recruiter Notes</h2>
        <div className="notes-container">
          <textarea
            className="notes-textarea"
            placeholder="Add your notes about this candidate..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows="6"
          ></textarea>
          <div className="notes-actions">
            <button className="btn-save-notes" onClick={handleSaveNotes}>
              💾 Save Notes
            </button>
            <button className="btn-clear-notes" onClick={handleClearNotes}>
              🗑 Clear Notes
            </button>
          </div>
        </div>
      </section>

      {/* Section 13: Action Buttons */}
      <section className="action-section">
        <div className="action-buttons">
          <button className="btn-action btn-shortlist" onClick={handleShortlist}>
            ✓ Shortlist Candidate
          </button>
          <button className="btn-action btn-reject" onClick={handleReject}>
            ✗ Reject Candidate
          </button>
          <button className="btn-action btn-download" onClick={handleDownload}>
            📥 Download Report
          </button>
          <button className="btn-action btn-dashboard" onClick={handleBackToDashboard}>
            ← Back to Dashboard
          </button>
        </div>
      </section>
    </div>
  );
}

export default ResumeAnalysis;
