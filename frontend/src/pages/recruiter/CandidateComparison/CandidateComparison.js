import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import RecruiterLayout from '../../../components/RecruiterLayout/RecruiterLayout';
import { getMyJobs } from '../../../services/jobService';
import { updateApplicationStatus } from '../../../services/recruiterService';
import './CandidateComparison.css';

const API_BASE_URL = 'http://127.0.0.1:8000';

/**
 * Candidate Comparison Page
 * Allows recruiters to compare two candidates who applied for the same job
 */
function CandidateComparison() {
  const location = useLocation();
  const initialSelectionApplied = useRef(false);
  // State
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [selectedApplicants, setSelectedApplicants] = useState([]);
  const [comparisonResult, setComparisonResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [loadingApplicants, setLoadingApplicants] = useState(false);
  const [updatingApplicationId, setUpdatingApplicationId] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  // Fetch jobs on component mount
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setError(null);
    console.log('[CandidateComparison] Starting fetchJobs...');
    console.log('[CandidateComparison] API will call:', 'http://127.0.0.1:8000/api/jobs/');
    
    try {
      const result = await getMyJobs();
      const activeOrClosedJobs = (result.data || []).filter(
        j => (j.status || 'active').toLowerCase() !== 'deleted'
      );
      console.log('[CandidateComparison] Raw result from getJobs():', result);
      console.log('[CandidateComparison] result.data:', activeOrClosedJobs);
      console.log('[CandidateComparison] Number of jobs:', activeOrClosedJobs.length);
      
      setJobs(activeOrClosedJobs);
      
      if (activeOrClosedJobs.length === 0) {
        setError('No jobs available. Please create a job first.');
      } else {
        console.log('[CandidateComparison] Successfully loaded', activeOrClosedJobs.length, 'jobs');
      }
    } catch (err) {
      console.error('[CandidateComparison] ERROR in fetchJobs:');
      console.error('[CandidateComparison] Error object:', err);
      console.error('[CandidateComparison] Error type:', typeof err);
      console.error('[CandidateComparison] Error message:', err.message);
      console.error('[CandidateComparison] Error stack:', err.stack);
      console.error('[CandidateComparison] Full error:', JSON.stringify(err, null, 2));
      
      setError(err.message || err.toString() || 'Failed to load jobs');
    }
  };

  // Fetch applicants when job is selected
  const handleJobSelect = async (jobId, initialApplicationIds = []) => {
    setSelectedJobId(jobId);
    setSelectedApplicants([]);
    setComparisonResult(null);
    setError(null);
    setStatusMessage('');
    
    if (!jobId) {
      setApplicants([]);
      return;
    }

    setLoadingApplicants(true);
    try {
      const token = localStorage.getItem('authToken') || localStorage.getItem('token');
      const response = await fetch(
        `${API_BASE_URL}/api/applicants/job/${jobId}?include_explanation=true`,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      if (!response.ok) {
        if (response.status === 404) {
          setApplicants([]);
          setError('No applicants found for this job');
          return;
        }
        if (response.status === 403) {
          const errData = await response.json().catch(() => ({}));
          setApplicants([]);
          setError(errData.detail || 'You can only view applicants for jobs you created.');
          return;
        }
        throw new Error('Failed to fetch applicants');
      }

      const data = await response.json();
      
      // Fetch candidate names for each applicant
      const applicantsWithNames = await Promise.all(
        (data.applicants || []).map(async (applicant) => {
          try {
            const userResponse = await fetch(
              `${API_BASE_URL}/api/auth/user/${applicant.candidate_id}`,
              {
                headers: {
                  'Authorization': `Bearer ${token}`
                }
              }
            );
            
            if (userResponse.ok) {
              const userData = await userResponse.json();
              return {
                ...applicant,
                candidate_name: userData.name || `Candidate ${applicant.candidate_id}`
              };
            }
          } catch (err) {
            console.error('Failed to fetch candidate name:', err);
          }
          
          return {
            ...applicant,
            candidate_name: `Candidate ${applicant.candidate_id}`
          };
        })
      );

      const rankedApplicants = applicantsWithNames
        .sort((a, b) =>
          Number(b.match_score || 0) - Number(a.match_score || 0) ||
          Number(a.application_id) - Number(b.application_id)
        )
        .map((applicant, index) => ({ ...applicant, rank: index + 1 }));
      setApplicants(rankedApplicants);
      setSelectedApplicants(
        initialApplicationIds
          .filter(applicationId =>
            rankedApplicants.some(applicant => applicant.application_id === applicationId)
          )
          .slice(0, 2)
      );
    } catch (err) {
      setError('Failed to load applicants');
      console.error(err);
    } finally {
      setLoadingApplicants(false);
    }
  };

  useEffect(() => {
    const transferredSelection = location.state;
    if (
      jobs.length > 0 &&
      transferredSelection?.jobId &&
      !initialSelectionApplied.current
    ) {
      initialSelectionApplied.current = true;
      handleJobSelect(
        Number(transferredSelection.jobId),
        Array.isArray(transferredSelection.applicationIds)
          ? transferredSelection.applicationIds
          : []
      );
    }
  }, [jobs, location.state]);

  // Handle applicant selection
  const handleApplicantToggle = (applicationId) => {
    setSelectedApplicants(prev => {
      if (prev.includes(applicationId)) {
        return prev.filter(id => id !== applicationId);
      } else if (prev.length < 2) {
        return [...prev, applicationId];
      }
      return prev;
    });
    setComparisonResult(null);
  };

  // Compare candidates
  const handleCompare = async () => {
    if (selectedApplicants.length !== 2 || !selectedJobId) return;

    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('authToken') || localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/comparison/compare`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          job_id: selectedJobId,
          application_ids: selectedApplicants
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Comparison failed');
      }

      const data = await response.json();
      setComparisonResult(data);
    } catch (err) {
      setError(err.message || 'Failed to compare candidates');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (candidate, status) => {
    const action = status === 'shortlisted' ? 'shortlist' : 'reject';
    if (!window.confirm(`${action === 'shortlist' ? 'Shortlist' : 'Reject'} ${candidate.name}?`)) {
      return;
    }

    setError(null);
    setStatusMessage('');
    setUpdatingApplicationId(candidate.application_id);

    try {
      const result = await updateApplicationStatus(candidate.application_id, status);
      const updatedStatus = result.data.status;
      setComparisonResult(previous => ({
        ...previous,
        candidate_a: previous.candidate_a.application_id === candidate.application_id
          ? { ...previous.candidate_a, status: updatedStatus }
          : previous.candidate_a,
        candidate_b: previous.candidate_b.application_id === candidate.application_id
          ? { ...previous.candidate_b, status: updatedStatus }
          : previous.candidate_b
      }));
      setApplicants(previous => previous.map(applicant =>
        applicant.application_id === candidate.application_id
          ? { ...applicant, status: updatedStatus }
          : applicant
      ));
      setStatusMessage(`${candidate.name} was ${updatedStatus}.`);
    } catch (err) {
      setError(err.message || `Failed to ${action} candidate`);
    } finally {
      setUpdatingApplicationId(null);
    }
  };

  return (
    <RecruiterLayout>
      <div className="content-header">
        <h1 className="page-heading">Candidate Comparison</h1>
        <p className="page-subheading">
          Compare applicants for the same job and make a faster, informed screening decision.
        </p>
      </div>

          {/* Job Selection */}
          <div className="comparison-card">
            <div className="form-group">
              <label className="form-label">Job:</label>
              <select 
                className="form-select"
                value={selectedJobId || ''}
                onChange={(e) => handleJobSelect(e.target.value ? parseInt(e.target.value) : null)}
              >
                <option value="">Select Job</option>
                {jobs.map(job => (
                  <option key={job.id} value={job.id}>
                    {job.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          {/* Applicants List */}
          {selectedJobId && !loadingApplicants && applicants.length > 0 && (
            <div className="comparison-card">
              <h3 className="card-title">Select Two Candidates to Compare</h3>
              <p className="selection-count">
                Selected Candidates: {selectedApplicants.length}/2
              </p>
              
              <div className="applicants-grid">
                {applicants.map(applicant => {
                  const explanation = applicant.explanation || {};
                  return (
                    <div
                      key={applicant.application_id}
                      className={`applicant-card ${selectedApplicants.includes(applicant.application_id) ? 'selected' : ''}`}
                      onClick={() => handleApplicantToggle(applicant.application_id)}
                    >
                      <div className="applicant-checkbox">
                        <input
                          type="checkbox"
                          checked={selectedApplicants.includes(applicant.application_id)}
                          onChange={() => handleApplicantToggle(applicant.application_id)}
                          onClick={(event) => event.stopPropagation()}
                          aria-label={`Select ${applicant.candidate_name} for comparison`}
                        />
                      </div>
                      <div className="applicant-info">
                        <div className="applicant-rank">Rank #{applicant.rank}</div>
                        <h4>{applicant.candidate_name}</h4>
                        <p className="applicant-meta">
                          Candidate ID: {applicant.candidate_id} · Application ID: {applicant.application_id}
                        </p>
                        <p className="applicant-meta">Resume ID: {applicant.resume_id}</p>
                        <div className="applicant-scores">
                          <span className="score-badge">Match: {applicant.match_score}%</span>
                          <span className="score-badge">ATS: {applicant.ats_score}%</span>
                          <span className="comparison-status">{applicant.status}</span>
                        </div>
                        <div className="ranked-applicant-details">
                          <p>
                            <strong>Matching skills:</strong>{' '}
                            {explanation.matching_skills?.join(', ') || 'None recorded'}
                          </p>
                          <p>
                            <strong>Missing skills:</strong>{' '}
                            {explanation.missing_skills?.join(', ') || 'None recorded'}
                          </p>
                          <p>
                            <strong>Strengths:</strong>{' '}
                            {explanation.strengths?.join(' • ') || 'None recorded'}
                          </p>
                          <p>
                            <strong>AI recommendation:</strong>{' '}
                            {explanation.recommendation || 'None recorded'}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="compare-action">
                <button 
                  className="btn-primary btn-compare"
                  onClick={handleCompare}
                  disabled={selectedApplicants.length !== 2 || loading}
                >
                  {loading ? 'Comparing...' : 'Compare Candidates'}
                </button>
              </div>
            </div>
          )}

          {loadingApplicants && (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading applicants...</p>
            </div>
          )}

          {/* Comparison Result */}
          {comparisonResult && (
            <div className="comparison-result">
              <h2 className="result-title">AI-Assisted Candidate Comparison</h2>
              <p className="result-subtitle">Job: {comparisonResult.job_title}</p>
              {statusMessage && (
                <div className="decision-success" role="status">{statusMessage}</div>
              )}

              <div className="comparison-grid">
                {/* Candidate A */}
                <div className="candidate-column">
                  <h3 className="candidate-name">{comparisonResult.candidate_a.name}</h3>
                  <p className="compared-candidate-rank">
                    Rank #{applicants.find(applicant =>
                      applicant.application_id === comparisonResult.candidate_a.application_id
                    )?.rank || '—'}
                  </p>
                  
                  <div className="score-section">
                    <div className="score-item">
                      <span className="score-label">Match Score</span>
                      <span className="score-value">{comparisonResult.candidate_a.match_score}%</span>
                    </div>
                    <div className="score-item">
                      <span className="score-label">ATS Score</span>
                      <span className="score-value">{comparisonResult.candidate_a.ats_score}%</span>
                    </div>
                    <div className="score-item">
                      <span className="score-label">Status</span>
                      <span className={`status-badge status-${comparisonResult.candidate_a.status}`}>
                        {comparisonResult.candidate_a.status}
                      </span>
                    </div>
                  </div>

                  {comparisonResult.candidate_a.has_explanation ? (
                    <>
                      <div className="skills-section">
                        <h4>Matching Skills</h4>
                        <ul>
                          {comparisonResult.candidate_a.matching_skills.length > 0 ? (
                            comparisonResult.candidate_a.matching_skills.map((skill, idx) => (
                              <li key={idx}>{skill}</li>
                            ))
                          ) : (
                            <li className="empty-text">No matching skills recorded</li>
                          )}
                        </ul>
                      </div>

                      <div className="skills-section">
                        <h4>Missing Skills</h4>
                        <ul>
                          {comparisonResult.candidate_a.missing_skills.length > 0 ? (
                            comparisonResult.candidate_a.missing_skills.map((skill, idx) => (
                              <li key={idx} className="missing-skill">{skill}</li>
                            ))
                          ) : (
                            <li className="empty-text">No missing skills</li>
                          )}
                        </ul>
                      </div>

                      <div className="strengths-section">
                        <h4>Strengths</h4>
                        <ul>
                          {comparisonResult.candidate_a.strengths.length > 0 ? (
                            comparisonResult.candidate_a.strengths.map((strength, idx) => (
                              <li key={idx}>{strength}</li>
                            ))
                          ) : (
                            <li className="empty-text">No strengths recorded</li>
                          )}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <div className="no-explanation">
                      <p>AI explanation is not available for this application.</p>
                    </div>
                  )}
                  <div className="candidate-decision-actions">
                    <button
                      className="btn-decision shortlist"
                      onClick={() => handleStatusUpdate(comparisonResult.candidate_a, 'shortlisted')}
                      disabled={
                        updatingApplicationId === comparisonResult.candidate_a.application_id ||
                        comparisonResult.candidate_a.status === 'shortlisted'
                      }
                    >
                      {updatingApplicationId === comparisonResult.candidate_a.application_id
                        ? 'Saving...'
                        : comparisonResult.candidate_a.status === 'shortlisted'
                          ? 'Shortlisted'
                          : 'Shortlist'}
                    </button>
                    <button
                      className="btn-decision reject"
                      onClick={() => handleStatusUpdate(comparisonResult.candidate_a, 'rejected')}
                      disabled={
                        updatingApplicationId === comparisonResult.candidate_a.application_id ||
                        comparisonResult.candidate_a.status === 'rejected'
                      }
                    >
                      {comparisonResult.candidate_a.status === 'rejected' ? 'Rejected' : 'Reject'}
                    </button>
                  </div>
                </div>

                {/* Candidate B */}
                <div className="candidate-column">
                  <h3 className="candidate-name">{comparisonResult.candidate_b.name}</h3>
                  <p className="compared-candidate-rank">
                    Rank #{applicants.find(applicant =>
                      applicant.application_id === comparisonResult.candidate_b.application_id
                    )?.rank || '—'}
                  </p>
                  
                  <div className="score-section">
                    <div className="score-item">
                      <span className="score-label">Match Score</span>
                      <span className="score-value">{comparisonResult.candidate_b.match_score}%</span>
                    </div>
                    <div className="score-item">
                      <span className="score-label">ATS Score</span>
                      <span className="score-value">{comparisonResult.candidate_b.ats_score}%</span>
                    </div>
                    <div className="score-item">
                      <span className="score-label">Status</span>
                      <span className={`status-badge status-${comparisonResult.candidate_b.status}`}>
                        {comparisonResult.candidate_b.status}
                      </span>
                    </div>
                  </div>

                  {comparisonResult.candidate_b.has_explanation ? (
                    <>
                      <div className="skills-section">
                        <h4>Matching Skills</h4>
                        <ul>
                          {comparisonResult.candidate_b.matching_skills.length > 0 ? (
                            comparisonResult.candidate_b.matching_skills.map((skill, idx) => (
                              <li key={idx}>{skill}</li>
                            ))
                          ) : (
                            <li className="empty-text">No matching skills recorded</li>
                          )}
                        </ul>
                      </div>

                      <div className="skills-section">
                        <h4>Missing Skills</h4>
                        <ul>
                          {comparisonResult.candidate_b.missing_skills.length > 0 ? (
                            comparisonResult.candidate_b.missing_skills.map((skill, idx) => (
                              <li key={idx} className="missing-skill">{skill}</li>
                            ))
                          ) : (
                            <li className="empty-text">No missing skills</li>
                          )}
                        </ul>
                      </div>

                      <div className="strengths-section">
                        <h4>Strengths</h4>
                        <ul>
                          {comparisonResult.candidate_b.strengths.length > 0 ? (
                            comparisonResult.candidate_b.strengths.map((strength, idx) => (
                              <li key={idx}>{strength}</li>
                            ))
                          ) : (
                            <li className="empty-text">No strengths recorded</li>
                          )}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <div className="no-explanation">
                      <p>AI explanation is not available for this application.</p>
                    </div>
                  )}
                  <div className="candidate-decision-actions">
                    <button
                      className="btn-decision shortlist"
                      onClick={() => handleStatusUpdate(comparisonResult.candidate_b, 'shortlisted')}
                      disabled={
                        updatingApplicationId === comparisonResult.candidate_b.application_id ||
                        comparisonResult.candidate_b.status === 'shortlisted'
                      }
                    >
                      {updatingApplicationId === comparisonResult.candidate_b.application_id
                        ? 'Saving...'
                        : comparisonResult.candidate_b.status === 'shortlisted'
                          ? 'Shortlisted'
                          : 'Shortlist'}
                    </button>
                    <button
                      className="btn-decision reject"
                      onClick={() => handleStatusUpdate(comparisonResult.candidate_b, 'rejected')}
                      disabled={
                        updatingApplicationId === comparisonResult.candidate_b.application_id ||
                        comparisonResult.candidate_b.status === 'rejected'
                      }
                    >
                      {comparisonResult.candidate_b.status === 'rejected' ? 'Rejected' : 'Reject'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Comparison Summary */}
              <div className="comparison-summary">
                <h3>Comparison Summary</h3>
                <p className="summary-text">{comparisonResult.comparison.comparison_summary}</p>
                
                <div className="recommendation-box">
                  <h4>AI-Assisted Recommendation</h4>
                  <p className="recommended-candidate">
                    {comparisonResult.comparison.stronger_candidate === 'Similar' 
                      ? 'Both candidates are similarly qualified'
                      : `${comparisonResult.comparison.stronger_candidate} shows stronger screening results`
                    }
                  </p>
                  <p className="disclaimer">
                    Final hiring decisions should be made by the recruiter.
                  </p>
                </div>
              </div>
            </div>
          )}
    </RecruiterLayout>
  );
}

export default CandidateComparison;
