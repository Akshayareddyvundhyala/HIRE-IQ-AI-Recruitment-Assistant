import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../../services/authService';
import { getJobs } from '../../../services/jobService';
import './CandidateComparison.css';

const API_BASE_URL = 'http://127.0.0.1:8000';

/**
 * Candidate Comparison Page
 * Allows recruiters to compare two candidates who applied for the same job
 */
function CandidateComparison() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  // State
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [selectedApplicants, setSelectedApplicants] = useState([]);
  const [comparisonResult, setComparisonResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [loadingApplicants, setLoadingApplicants] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const toggleProfileDropdown = () => setProfileDropdownOpen(!profileDropdownOpen);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
      navigate('/', { replace: true });
    }
  };

  // Fetch jobs on component mount
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setError(null);
    console.log('[CandidateComparison] Starting fetchJobs...');
    console.log('[CandidateComparison] API will call:', 'http://127.0.0.1:8000/api/jobs/');
    
    try {
      const result = await getJobs();
      console.log('[CandidateComparison] Raw result from getJobs():', result);
      console.log('[CandidateComparison] result.data:', result.data);
      console.log('[CandidateComparison] Number of jobs:', result.data?.length);
      
      setJobs(result.data || []);
      
      if (result.data && result.data.length === 0) {
        setError('No jobs available. Please create a job first.');
      } else {
        console.log('[CandidateComparison] Successfully loaded', result.data?.length, 'jobs');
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
  const handleJobSelect = async (jobId) => {
    setSelectedJobId(jobId);
    setSelectedApplicants([]);
    setComparisonResult(null);
    setError(null);
    
    if (!jobId) {
      setApplicants([]);
      return;
    }

    setLoadingApplicants(true);
    try {
      const token = localStorage.getItem('token');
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

      setApplicants(applicantsWithNames);
    } catch (err) {
      setError('Failed to load applicants');
      console.error(err);
    } finally {
      setLoadingApplicants(false);
    }
  };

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
      const token = localStorage.getItem('token');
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

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <svg className="logo-icon" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="url(#sidebarGradient1)" />
              <path d="M2 17L12 22L22 17V12L12 17L2 12V17Z" fill="url(#sidebarGradient2)" />
              <defs>
                <linearGradient id="sidebarGradient1" x1="2" y1="2" x2="22" y2="12" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#4F46E5" />
                  <stop offset="1" stopColor="#7C3AED" />
                </linearGradient>
                <linearGradient id="sidebarGradient2" x1="2" y1="12" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#06B6D4" />
                  <stop offset="1" stopColor="#7C3AED" />
                </linearGradient>
              </defs>
            </svg>
            <span className="logo-text">AI Resume Screening</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <a href="/dashboard" className="nav-item">
            <span className="nav-icon">🏠</span>
            <span className="nav-text">Dashboard</span>
          </a>
          <a href="/job-description" className="nav-item">
            <span className="nav-icon">📋</span>
            <span className="nav-text">Job Descriptions</span>
          </a>
          <a href="/candidate-ranking" className="nav-item">
            <span className="nav-icon">👥</span>
            <span className="nav-text">Candidates</span>
          </a>
          <a href="/resume-comparison" className="nav-item active">
            <span className="nav-icon">⚖️</span>
            <span className="nav-text">Candidate Comparison</span>
          </a>
          <a href="/analytics" className="nav-item">
            <span className="nav-icon">📊</span>
            <span className="nav-text">Analytics</span>
          </a>
          <a href="/settings" className="nav-item">
            <span className="nav-icon">⚙</span>
            <span className="nav-text">Settings</span>
          </a>
          <button onClick={handleLogout} className="nav-item logout-btn">
            <span className="nav-icon">🚪</span>
            <span className="nav-text">Logout</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <p>AI Resume Screening</p>
          <p className="version">Version 1.0</p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="dashboard-main">
        {/* Top Navigation */}
        <header className="dashboard-topnav">
          <div className="topnav-container">
            <button className="hamburger-btn" onClick={toggleSidebar}>
              <span></span>
              <span></span>
              <span></span>
            </button>

            <div className="topnav-left">
              <h2 className="topnav-title">Candidate Comparison</h2>
            </div>

            <div className="topnav-right">
              <button className="topnav-icon-btn" title="Notifications">🔔</button>
              <button className="topnav-icon-btn" title="Messages">💬</button>
              <div className="profile-dropdown-container">
                <button className="profile-btn" onClick={toggleProfileDropdown}>
                  <div className="profile-avatar">RH</div>
                  <span className="profile-name">Recruiter</span>
                  <span className="dropdown-arrow">▼</span>
                </button>
                {profileDropdownOpen && (
                  <div className="profile-dropdown">
                    <a href="/recruiter-profile" className="dropdown-item">My Profile</a>
                    <button onClick={handleLogout} className="dropdown-item">Logout</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="dashboard-content">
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
                {applicants.map(applicant => (
                  <div 
                    key={applicant.application_id}
                    className={`applicant-card ${selectedApplicants.includes(applicant.application_id) ? 'selected' : ''}`}
                    onClick={() => handleApplicantToggle(applicant.application_id)}
                  >
                    <div className="applicant-checkbox">
                      <input 
                        type="checkbox"
                        checked={selectedApplicants.includes(applicant.application_id)}
                        onChange={() => {}}
                      />
                    </div>
                    <div className="applicant-info">
                      <h4>{applicant.candidate_name}</h4>
                      <p className="applicant-meta">Application ID: {applicant.application_id}</p>
                      <div className="applicant-scores">
                        <span className="score-badge">Match: {applicant.match_score}%</span>
                        <span className="score-badge">ATS: {applicant.ats_score}%</span>
                        <span className={`status-badge status-${applicant.status}`}>
                          {applicant.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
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

              <div className="comparison-grid">
                {/* Candidate A */}
                <div className="candidate-column">
                  <h3 className="candidate-name">{comparisonResult.candidate_a.name}</h3>
                  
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
                </div>

                {/* Candidate B */}
                <div className="candidate-column">
                  <h3 className="candidate-name">{comparisonResult.candidate_b.name}</h3>
                  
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
        </div>
      </div>

      {sidebarOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}
    </div>
  );
}

export default CandidateComparison;
