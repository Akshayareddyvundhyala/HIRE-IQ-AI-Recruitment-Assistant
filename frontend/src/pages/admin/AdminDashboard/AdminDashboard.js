import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { logout } from '../../../services/authService';
import './AdminDashboard.css';
import {
  getAllCandidates,
  deleteCandidate,
  getAllRecruiters,
  deleteRecruiter,
  getAllJobs,
  deleteJob
} from '../../../services/adminService';

function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('candidates');
  const [candidates, setCandidates] = useState([]);
  const [recruiters, setRecruiters] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      if (activeTab === 'candidates') {
        const response = await getAllCandidates();
        if (response.success) {
          setCandidates(response.data.candidates || []);
        } else {
          setError(response.error);
        }
      } else if (activeTab === 'recruiters') {
        const response = await getAllRecruiters();
        if (response.success) {
          setRecruiters(response.data.recruiters || []);
        } else {
          setError(response.error);
        }
      } else if (activeTab === 'jobs') {
        const response = await getAllJobs();
        if (response.success) {
          setJobs(response.data.jobs || []);
        } else {
          setError(response.error);
        }
      }
    } catch (err) {
      setError('Failed to load data');
      console.error('Load error:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle logout with browser history protection
   */
  const handleLogout = async () => {
    try {
      await logout();
      // Navigate to home with replace to prevent back navigation
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
      // Still navigate to home even if logout fails
      navigate('/', { replace: true });
    }
  };

  const handleDeleteCandidate = async (id) => {
    if (!window.confirm('Are you sure you want to delete this candidate?')) return;
    
    try {
      const response = await deleteCandidate(id);
      if (response.success) {
        setCandidates(candidates.filter(c => c.id !== id));
        alert('Candidate deleted successfully');
      } else {
        alert('Failed to delete candidate: ' + response.error);
      }
    } catch (err) {
      alert('Error deleting candidate');
      console.error(err);
    }
  };

  const handleDeleteRecruiter = async (id) => {
    if (!window.confirm('Are you sure you want to delete this recruiter?')) return;
    
    try {
      const response = await deleteRecruiter(id);
      if (response.success) {
        setRecruiters(recruiters.filter(r => r.id !== id));
        alert('Recruiter deleted successfully');
      } else {
        alert('Failed to delete recruiter: ' + response.error);
      }
    } catch (err) {
      alert('Error deleting recruiter');
      console.error(err);
    }
  };

  const handleDeleteJob = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;
    
    try {
      const response = await deleteJob(id);
      if (response.success) {
        setJobs(jobs.filter(j => j.id !== id));
        alert('Job deleted successfully');
      } else {
        alert('Failed to delete job: ' + response.error);
      }
    } catch (err) {
      alert('Error deleting job');
      console.error(err);
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage candidates, recruiters, and job postings</p>
        </div>
        <div className="admin-header-actions">
          <Link to="/settings" className="btn-admin-settings">
            ⚙ Settings
          </Link>
          <button className="btn-logout-admin" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>

      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === 'candidates' ? 'active' : ''}`}
          onClick={() => setActiveTab('candidates')}
        >
          👥 Candidates
        </button>
        <button
          className={`tab-btn ${activeTab === 'recruiters' ? 'active' : ''}`}
          onClick={() => setActiveTab('recruiters')}
        >
          🏢 Recruiters
        </button>
        <button
          className={`tab-btn ${activeTab === 'jobs' ? 'active' : ''}`}
          onClick={() => setActiveTab('jobs')}
        >
          💼 Jobs
        </button>
      </div>

      <div className="admin-content">
        {loading ? (
          <div className="admin-loading">
            <div className="loader"></div>
            <p>Loading...</p>
          </div>
        ) : error ? (
          <div className="admin-error">
            <p>❌ {error}</p>
            <button className="btn-retry" onClick={loadData}>Retry</button>
          </div>
        ) : (
          <>
            {activeTab === 'candidates' && (
              <div className="data-section">
                <div className="section-header">
                  <h2>Candidates ({candidates.length})</h2>
                </div>
                {candidates.length === 0 ? (
                  <div className="empty-state">
                    <p>No candidates found</p>
                  </div>
                ) : (
                  <div className="data-table-wrapper">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Role</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {candidates.map((candidate) => (
                          <tr key={candidate.id}>
                            <td>{candidate.id}</td>
                            <td>{candidate.name || 'N/A'}</td>
                            <td>{candidate.email}</td>
                            <td><span className="role-badge">{candidate.role}</span></td>
                            <td>
                              <button
                                className="btn-delete-small"
                                onClick={() => handleDeleteCandidate(candidate.id)}
                              >
                                🗑️ Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'recruiters' && (
              <div className="data-section">
                <div className="section-header">
                  <h2>Recruiters ({recruiters.length})</h2>
                </div>
                {recruiters.length === 0 ? (
                  <div className="empty-state">
                    <p>No recruiters found</p>
                  </div>
                ) : (
                  <div className="data-table-wrapper">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Role</th>
                          <th>Jobs Posted</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recruiters.map((recruiter) => (
                          <tr key={recruiter.id}>
                            <td>{recruiter.id}</td>
                            <td>{recruiter.name || 'N/A'}</td>
                            <td>{recruiter.email}</td>
                            <td><span className="role-badge">{recruiter.role}</span></td>
                            <td>N/A</td>
                            <td>
                              <button
                                className="btn-delete-small"
                                onClick={() => handleDeleteRecruiter(recruiter.id)}
                              >
                                🗑️ Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'jobs' && (
              <div className="data-section">
                <div className="section-header">
                  <h2>Jobs ({jobs.length})</h2>
                </div>
                {jobs.length === 0 ? (
                  <div className="empty-state">
                    <p>No jobs found</p>
                  </div>
                ) : (
                  <div className="data-table-wrapper">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Title</th>
                          <th>Recruiter</th>
                          <th>Skills</th>
                          <th>Applications</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {jobs.map((job) => (
                          <tr key={job.id}>
                            <td>{job.id}</td>
                            <td>{job.title}</td>
                            <td>{job.recruiter_name || 'N/A'}</td>
                            <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {job.skills || 'N/A'}
                            </td>
                            <td>{job.total_applications || 0}</td>
                            <td>
                              <button
                                className="btn-delete-small"
                                onClick={() => handleDeleteJob(job.id)}
                              >
                                🗑️ Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
