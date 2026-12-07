import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyJobs } from '../../../services/jobService';
import { getRankedCandidates } from '../../../services/recruiterService';
import { getApplicationExplanation } from '../../../services/applicationService';
import ExplanationCard from '../../../components/common/ExplanationCard/ExplanationCard';
import './CandidateRanking.css';

/**
 * Candidate Ranking Page Component
 * Compare candidates based on AI Resume Analysis and ATS Matching
 */
function CandidateRanking() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    jobRole: 'All',
    experience: 'All',
    skills: 'All',
    education: 'All',
    location: 'All',
    status: 'All',
    minScore: 0
  });
  const [sortBy, setSortBy] = useState('rank');
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  
  // Backend integration states
  const [availableJobs, setAvailableJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState('');
  const [applicantsData, setApplicantsData] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(false);
  const [loadingApplicants, setLoadingApplicants] = useState(false);
  const [error, setError] = useState('');
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [applicantExplanation, setApplicantExplanation] = useState(null);
  const [loadingExplanation, setLoadingExplanation] = useState(false);

  // Load available jobs on mount
  useEffect(() => {
    loadJobs();
  }, []);

  // Load applicants when job is selected
  useEffect(() => {
    if (selectedJobId) {
      loadApplicants(selectedJobId);
    }
  }, [selectedJobId]);

  /**
   * Load available jobs
   */
  const loadJobs = async () => {
    setLoadingJobs(true);
    setError('');
    try {
      const result = await getMyJobs();
      setAvailableJobs(
        (result.data || []).filter(j => (j.status || 'active').toLowerCase() !== 'deleted')
      );
    } catch (err) {
      console.error('Failed to load jobs:', err);
      setError('Failed to load jobs: ' + err.message);
    } finally {
      setLoadingJobs(false);
    }
  };

  /**
   * Load applicants for selected job
   */
  const loadApplicants = async (jobId) => {
    setLoadingApplicants(true);
    setError('');
    try {
      const result = await getRankedCandidates(jobId, true);
      const token = localStorage.getItem('authToken') || localStorage.getItem('token');
      const applicantsWithNames = await Promise.all(
        (result.data || []).map(async (applicant) => {
          try {
            const headers = token ? { Authorization: `Bearer ${token}` } : {};
            const response = await fetch(
              `http://127.0.0.1:8000/api/auth/user/${applicant.candidate_id}`,
              { headers }
            );
            if (response.ok) {
              const candidate = await response.json();
              return { ...applicant, candidate_name: candidate.name };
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
      setApplicantsData(applicantsWithNames);
      setSelectedCandidates([]);
    } catch (err) {
      console.error('Failed to load applicants:', err);
      setError('Failed to load applicants: ' + err.message);
      setApplicantsData([]);
    } finally {
      setLoadingApplicants(false);
    }
  };

  /**
   * Fetch and display explanation for an applicant
   */
  const handleViewExplanation = async (applicant) => {
    setSelectedApplicant(applicant);
    setApplicantExplanation(null);
    setLoadingExplanation(true);
    
    try {
      const result = await getApplicationExplanation(applicant.application_id);
      setApplicantExplanation(result.data);
    } catch (err) {
      console.error('Failed to fetch explanation:', err);
      setApplicantExplanation(null);
    } finally {
      setLoadingExplanation(false);
    }
  };

  /**
   * Close explanation modal
   */
  const handleCloseExplanation = () => {
    setSelectedApplicant(null);
    setApplicantExplanation(null);
  };

  // SECTION 1: Summary Cards Data (calculated from real applicants)
  const calculateSummaryCards = () => {
    const total = applicantsData.length;
    const shortlisted = applicantsData.filter(a => a.status === 'shortlisted').length;
    const rejected = applicantsData.filter(a => a.status === 'rejected').length;
    const pending = applicantsData.filter(a => a.status === 'applied').length;
    
    const avgMatchScore = total > 0 
      ? (applicantsData.reduce((sum, a) => sum + (a.match_score || 0), 0) / total).toFixed(1)
      : '0.0';
    
    const maxMatchScore = total > 0
      ? Math.max(...applicantsData.map(a => a.match_score || 0)).toFixed(0)
      : '0';

    return [
      {
        icon: '👥',
        number: total.toString(),
        title: 'Total Applicants',
        description: 'All applications received',
        color: '#4F46E5'
      },
      {
        icon: '✅',
        number: shortlisted.toString(),
        title: 'Shortlisted',
        description: 'Qualified candidates',
        color: '#10B981'
      },
      {
        icon: '📋',
        number: pending.toString(),
        title: 'Pending Review',
        description: 'Awaiting decision',
        color: '#06B6D4'
      },
      {
        icon: '❌',
        number: rejected.toString(),
        title: 'Rejected',
        description: 'Did not meet criteria',
        color: '#EF4444'
      },
      {
        icon: '📊',
        number: avgMatchScore,
        title: 'Avg Match Score',
        description: 'Overall match rate',
        color: '#F59E0B'
      },
      {
        icon: '🏆',
        number: maxMatchScore,
        title: 'Highest Match',
        description: 'Top candidate rating',
        color: '#8B5CF6'
      }
    ];
  };

  const summaryCards = calculateSummaryCards();

  // SECTION 7: Recent Activities (keep for UI, can be removed later)
  const recentActivities = [
    { id: 1, action: 'Candidate shortlisted', candidate: 'Recent activity', time: '2 hours ago', icon: '✅' },
    { id: 2, action: 'Resume analyzed', candidate: 'Recent activity', time: '4 hours ago', icon: '📄' },
    { id: 3, action: 'Status updated', candidate: 'Recent activity', time: '6 hours ago', icon: '📅' }
  ];

  // SECTION 6: Recommendations (keep for UI, can be removed later)
  const recommendations = [
    { id: 1, candidate: 'Top Candidate', type: 'positive', text: 'Review high-scoring applicants', icon: '🌟' },
    { id: 2, candidate: 'Pending Review', type: 'warning', text: 'Several applications pending', icon: '⚠️' }
  ];

  // Filter and sort applicants
  const getFilteredCandidates = () => {
    const query = searchQuery.trim().toLowerCase();
    return [...applicantsData]
      .filter(applicant => {
        const matchesStatus = filters.status === 'All' || applicant.status === filters.status;
        const matchesScore = Number(applicant.match_score) >= filters.minScore;
        const matchesSearch = !query ||
          (applicant.candidate_name || '').toLowerCase().includes(query) ||
          String(applicant.candidate_id).includes(query) ||
          String(applicant.application_id).includes(query);
        return matchesStatus && matchesScore && matchesSearch;
      })
      .sort((a, b) => (a.rank || 0) - (b.rank || 0));
  };

  const filteredCandidates = getFilteredCandidates();
  const rankedCandidates = filteredCandidates;

  // Handle actions
  const handleSearch = () => {
    // Search functionality (already handled by filter)
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setFilters({
      jobRole: 'All',
      experience: 'All',
      skills: 'All',
      education: 'All',
      location: 'All',
      status: 'All',
      minScore: 0
    });
  };

  const handleSelectCandidate = (candidateId) => {
    if (selectedCandidates.includes(candidateId)) {
      setSelectedCandidates(selectedCandidates.filter(id => id !== candidateId));
    } else if (selectedCandidates.length < 2) {
      setSelectedCandidates([...selectedCandidates, candidateId]);
    }
  };

  const handleCompare = () => {
    if (selectedCandidates.length === 2) {
      navigate('/resume-comparison', {
        state: {
          jobId: Number(selectedJobId),
          applicationIds: selectedCandidates
        }
      });
    }
  };

  const handleView = (applicant) => {
    handleViewExplanation(applicant);
  };

  return (
    <div className="candidate-ranking-page">
      {/* Page Header */}
      <div className="cr-header">
        <div>
          <h1>Candidate Ranking</h1>
          <p className="cr-subtitle">Compare candidates based on AI Resume Analysis and ATS Matching</p>
        </div>
      </div>

      {/* Job Selector Section */}
      <section className="cr-job-selector-section">
        <div className="job-selector-card">
          <h3>Select Job to View Applicants</h3>
          {error && (
            <div style={{ padding: '12px', marginBottom: '16px', background: '#f8d7da', border: '1px solid #f5c6cb', borderRadius: '8px', color: '#721c24' }}>
              ⚠ {error}
            </div>
          )}
          {loadingJobs ? (
            <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
              Loading jobs...
            </div>
          ) : availableJobs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
              No jobs available. Please create a job first.
            </div>
          ) : (
            <div className="job-selector-grid">
              <div className="form-group">
                <label htmlFor="jobSelector">Choose a Job:</label>
                <select
                  id="jobSelector"
                  value={selectedJobId}
                  onChange={(e) => {
                    setSelectedCandidates([]);
                    setSelectedJobId(e.target.value);
                  }}
                  className="filter-select"
                  style={{ width: '100%', padding: '10px', fontSize: '16px' }}
                >
                  <option value="">-- Select a Job --</option>
                  {availableJobs.map((job) => (
                    <option key={job.id} value={job.id}>
                      {job.title} (ID: {job.id})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Loading State */}
      {loadingApplicants && (
        <div style={{ textAlign: 'center', padding: '40px', fontSize: '18px', color: '#666' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
          Loading applicants...
        </div>
      )}

      {/* No Job Selected */}
      {!selectedJobId && !loadingApplicants && (
        <div style={{ textAlign: 'center', padding: '40px', fontSize: '18px', color: '#666' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>👆</div>
          Please select a job to view its applicants
        </div>
      )}

      {/* No Applicants */}
      {selectedJobId && !loadingApplicants && applicantsData.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', fontSize: '18px', color: '#666' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
          No applicants found for this job
        </div>
      )}

      {/* Display Applicants Data */}
      {selectedJobId && !loadingApplicants && applicantsData.length > 0 && (
        <>
          {/* SECTION 1: Summary Cards */}
          <section className="cr-summary-section">
            <div className="summary-grid">
              {summaryCards.map((card, index) => (
                <div key={index} className="summary-card">
                  <div className="summary-icon" style={{ color: card.color }}>
                    {card.icon}
                  </div>
                  <div className="summary-content">
                    <h3 className="summary-number" style={{ color: card.color }}>{card.number}</h3>
                    <p className="summary-title">{card.title}</p>
                    <p className="summary-description">{card.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

      {/* SECTION 2: Search & Filters */}
      <section className="cr-filters-section">
        <div className="filters-card">
          <h3>Search & Filters</h3>
          <div className="filters-grid">
            <div className="filter-group full-width">
              <label>Search Candidate</label>
              <input
                type="text"
                placeholder="Search by name or role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="filter-input"
              />
            </div>

            <div className="filter-group">
              <label>Job Role</label>
              <select
                value={filters.jobRole}
                onChange={(e) => setFilters({ ...filters, jobRole: e.target.value })}
                className="filter-select"
              >
                <option value="All">All Roles</option>
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Full Stack Developer">Full Stack Developer</option>
                <option value="DevOps Engineer">DevOps Engineer</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Experience</label>
              <select
                value={filters.experience}
                onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
                className="filter-select"
              >
                <option value="All">All Experience</option>
                <option value="0-2 years">0-2 years</option>
                <option value="2-5 years">2-5 years</option>
                <option value="5+ years">5+ years</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Location</label>
              <select
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                className="filter-select"
              >
                <option value="All">All Locations</option>
                <option value="San Francisco">San Francisco, CA</option>
                <option value="New York">New York, NY</option>
                <option value="Seattle">Seattle, WA</option>
                <option value="Austin">Austin, TX</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Status</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="filter-select"
              >
                <option value="All">All Status</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="applied">Pending</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Minimum AI Score</label>
              <input
                type="number"
                min="0"
                max="100"
                value={filters.minScore}
                onChange={(e) => setFilters({ ...filters, minScore: parseInt(e.target.value) || 0 })}
                className="filter-input"
                placeholder="0-100"
              />
            </div>
          </div>

          <div className="filter-actions">
            <button className="btn-search" onClick={handleSearch}>
              <span className="btn-icon">🔍</span>
              Search
            </button>
            <button className="btn-reset" onClick={handleResetFilters}>
              <span className="btn-icon">🔄</span>
              Reset Filters
            </button>
            {selectedCandidates.length === 2 && (
              <button className="btn-compare" onClick={handleCompare}>
                <span className="btn-icon">⚖️</span>
                Compare Selected
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="cr-content-layout">
        <div className="cr-left-column">
          {/* SECTION 3: Candidate Ranking Table */}
          <section className="cr-table-section">
            <div className="section-header">
              <h2>All Applicants ({filteredCandidates.length})</h2>
            </div>
            <div className="table-wrapper">
              <table className="cr-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                      <th>Candidate</th>
                    <th>Candidate ID</th>
                      <th>App ID</th>
                    <th>Resume ID</th>
                    <th>Match Score</th>
                    <th>ATS Score</th>
                    <th>Status</th>
                      <th>Compare</th>
                      <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCandidates.map((applicant, index) => (
                    <tr key={applicant.application_id}>
                        <td className="rank-cell">#{applicant.rank || index + 1}</td>
                        <td>{applicant.candidate_name}</td>
                      <td>{applicant.candidate_id}</td>
                        <td>{applicant.application_id}</td>
                      <td>{applicant.resume_id}</td>
                      <td>
                          <div className="score-badge ai">{Number(applicant.match_score || 0).toFixed(2)}%</div>
                      </td>
                      <td>
                          <div className="score-badge ats">{Number(applicant.ats_score || 0).toFixed(2)}%</div>
                      </td>
                      <td>
                          <span className={`ranked-status status-${applicant.status}`}>
                            {applicant.status}
                          </span>
                      </td>
                      <td>
                          <input
                            type="checkbox"
                            aria-label={`Select ${applicant.candidate_name} for comparison`}
                            checked={selectedCandidates.includes(applicant.application_id)}
                            onChange={() => handleSelectCandidate(applicant.application_id)}
                            disabled={
                              !selectedCandidates.includes(applicant.application_id) &&
                              selectedCandidates.length >= 2
                            }
                          />
                        </td>
                        <td>
                          <button
                            className="action-icon view"
                            onClick={() => handleView(applicant)}
                            title="View candidate details"
                            aria-label={`View ${applicant.candidate_name} details`}
                          >
                            👁️
                          </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 4: Top 5 Candidates */}
          <section className="cr-top-candidates-section">
            <div className="section-header">
              <h2>Candidate Details by Rank</h2>
            </div>
            <div className="top-candidates-grid">
              {rankedCandidates.map((applicant, index) => (
                <div key={applicant.application_id} className="top-candidate-card">
                  <div className="candidate-profile">
                    <div className="candidate-photo-large">#{applicant.rank || index + 1}</div>
                    <h3>{applicant.candidate_name}</h3>
                    <p className="current-role">Candidate ID: {applicant.candidate_id}</p>
                    <p className="current-role">Resume ID: {applicant.resume_id}</p>
                  </div>
                  <div className="candidate-details">
                    <div className="detail-row">
                      <span className="detail-label">Application ID:</span>
                      <span className="detail-value">{applicant.application_id}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Status:</span>
                      <span className="detail-value">{applicant.status}</span>
                    </div>
                  </div>
                  <div className="candidate-scores">
                    <div className="score-item">
                      <span className="score-label">Match Score</span>
                      <span className="score-value ai">{Number(applicant.match_score || 0).toFixed(2)}%</span>
                    </div>
                    <div className="score-item">
                      <span className="score-label">ATS Score</span>
                      <span className="score-value ats">{Number(applicant.ats_score || 0).toFixed(2)}%</span>
                    </div>
                  </div>
                  {applicant.explanation && (
                    <div className="ranked-explanation-details">
                      <div>
                        <strong>Matching skills</strong>
                        <p>{applicant.explanation.matching_skills?.join(', ') || 'None recorded'}</p>
                      </div>
                      <div>
                        <strong>Missing skills</strong>
                        <p>{applicant.explanation.missing_skills?.join(', ') || 'None recorded'}</p>
                      </div>
                      <div>
                        <strong>Strengths</strong>
                        <p>{applicant.explanation.strengths?.join(' • ') || 'None recorded'}</p>
                      </div>
                      <div>
                        <strong>AI recommendation</strong>
                        <p>{applicant.explanation.recommendation || 'None recorded'}</p>
                      </div>
                    </div>
                  )}
                  <button
                    className="btn-view-profile"
                    onClick={() => handleView(applicant)}
                  >
                    View Full Details
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="cr-right-column">
          {/* SECTION 6: Recruiter Recommendations */}
          <section className="cr-recommendations-section">
            <div className="section-header">
              <h2>Recommendations</h2>
            </div>
            <div className="recommendations-list">
              {recommendations.map((rec) => (
                <div key={rec.id} className={`recommendation-card ${rec.type}`}>
                  <div className="rec-icon">{rec.icon}</div>
                  <div className="rec-content">
                    <p className="rec-text">{rec.text}</p>
                    <p className="rec-candidate">{rec.candidate}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 7: Recent Activities */}
          <section className="cr-activities-section">
            <div className="section-header">
              <h2>Recent Activities</h2>
            </div>
            <div className="activities-timeline">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="activity-item">
                  <div className="activity-icon">{activity.icon}</div>
                  <div className="activity-content">
                    <p className="activity-action">{activity.action}</p>
                    <p className="activity-candidate">{activity.candidate}</p>
                    <p className="activity-time">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
        </>
      )}

      {/* Explanation Modal */}
      {selectedApplicant && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
            overflow: 'auto'
          }}
          onClick={handleCloseExplanation}
        >
          <div 
            style={{
              background: 'white',
              borderRadius: '16px',
              maxWidth: '900px',
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto',
              padding: '32px',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '24px', color: '#1a202c' }}>
                  Applicant Details & AI Explanation
                </h2>
                <p style={{ margin: '8px 0 0 0', color: '#718096' }}>
                  {selectedApplicant.candidate_name} · Rank #{selectedApplicant.rank} · Application ID: {selectedApplicant.application_id} · Candidate ID: {selectedApplicant.candidate_id}
                </p>
              </div>
              <button
                onClick={handleCloseExplanation}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '32px',
                  cursor: 'pointer',
                  color: '#718096',
                  padding: '0',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#f7fafc';
                  e.target.style.color = '#1a202c';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'none';
                  e.target.style.color = '#718096';
                }}
              >
                ×
              </button>
            </div>

            {/* Applicant Summary */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '16px',
              marginBottom: '24px',
              padding: '20px',
              background: '#f7fafc',
              borderRadius: '12px'
            }}>
              <div>
                <div style={{ fontSize: '13px', color: '#718096', marginBottom: '4px', fontWeight: '600' }}>Resume ID</div>
                <div style={{ fontSize: '18px', fontWeight: '700', color: '#1a202c' }}>{selectedApplicant.resume_id}</div>
              </div>
              <div>
                <div style={{ fontSize: '13px', color: '#718096', marginBottom: '4px', fontWeight: '600' }}>Match Score</div>
                <div style={{ fontSize: '18px', fontWeight: '700', color: '#667eea' }}>{selectedApplicant.match_score.toFixed(2)}%</div>
              </div>
              <div>
                <div style={{ fontSize: '13px', color: '#718096', marginBottom: '4px', fontWeight: '600' }}>ATS Score</div>
                <div style={{ fontSize: '18px', fontWeight: '700', color: '#48bb78' }}>{selectedApplicant.ats_score.toFixed(2)}%</div>
              </div>
              {/* Status badge removed */}
            </div>

            {/* AI Explanation */}
            {loadingExplanation ? (
              <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
                <div style={{ fontSize: '16px', color: '#718096' }}>Loading AI explanation...</div>
              </div>
            ) : (
              <ExplanationCard explanation={applicantExplanation} />
            )}

            {/* Close Button */}
            <div style={{ marginTop: '24px', textAlign: 'center' }}>
              <button
                onClick={handleCloseExplanation}
                style={{
                  padding: '12px 32px',
                  background: '#718096',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = '#4a5568'}
                onMouseLeave={(e) => e.target.style.background = '#718096'}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CandidateRanking;
