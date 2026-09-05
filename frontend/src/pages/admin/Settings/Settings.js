import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { logout } from '../../../services/authService';
import { 
  getAllCandidates, 
  deleteCandidateAdmin,
  getAllRecruiters,
  deleteRecruiterAdmin,
  getAllJobsAdmin,
  deleteJobAdmin
} from '../../../services/adminService';
import './Settings.css';

function Settings() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('candidates');
  const [candidates, setCandidates] = useState([]);
  const [recruiters, setRecruiters] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch data when tab changes
  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      if (activeTab === 'candidates') {
        const result = await getAllCandidates();
        if (result.success) {
          setCandidates(result.data.candidates || []);
        } else {
          setError(result.error);
        }
      } else if (activeTab === 'recruiters') {
        const result = await getAllRecruiters();
        if (result.success) {
          setRecruiters(result.data.recruiters || []);
        } else {
          setError(result.error);
        }
      } else if (activeTab === 'jobs') {
        const result = await getAllJobsAdmin();
        if (result.success) {
          setJobs(result.data.jobs || []);
        } else {
          setError(result.error);
        }
      }
    } catch (err) {
      setError(err.message);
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

  const handleDeleteCandidate = async (candidateId, candidateName) => {
    if (!window.confirm(`Are you sure you want to delete candidate "${candidateName}"?`)) {
      return;
    }

    const result = await deleteCandidateAdmin(candidateId);
    if (result.success) {
      alert('Candidate deleted successfully');
      fetchData();
    } else {
      alert(`Error: ${result.error}`);
    }
  };

  const handleDeleteRecruiter = async (recruiterId, recruiterName) => {
    if (!window.confirm(`Are you sure you want to delete recruiter "${recruiterName}"?`)) {
      return;
    }

    const result = await deleteRecruiterAdmin(recruiterId);
    if (result.success) {
      alert('Recruiter deleted successfully');
      fetchData();
    } else {
      alert(`Error: ${result.error}`);
    }
  };

  const handleDeleteJob = async (jobId, jobTitle) => {
    if (!window.confirm(`Are you sure you want to delete job "${jobTitle}"?`)) {
      return;
    }

    const result = await deleteJobAdmin(jobId);
    if (result.success) {
      alert('Job deleted successfully');
      fetchData();
    } else {
      alert(`Error: ${result.error}`);
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-container">
        <div className="settings-header-row">
          <div>
            <h1 className="settings-title">Admin Management</h1>
            <p style={{ color: '#666', marginBottom: '20px' }}>Manage candidates, recruiters, and job postings</p>
          </div>
          <div className="settings-header-actions">
            <Link to="/admin" className="btn-admin-nav">
              🏠 Dashboard
            </Link>
            <button className="btn-logout-admin" onClick={handleLogout}>
              🚪 Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="admin-tabs">
          <button 
            className={`admin-tab ${activeTab === 'candidates' ? 'active' : ''}`}
            onClick={() => setActiveTab('candidates')}
          >
            👥 Candidates
          </button>
          <button 
            className={`admin-tab ${activeTab === 'recruiters' ? 'active' : ''}`}
            onClick={() => setActiveTab('recruiters')}
          >
            🔍 Recruiters
          </button>
          <button 
            className={`admin-tab ${activeTab === 'jobs' ? 'active' : ''}`}
            onClick={() => setActiveTab('jobs')}
          >
            💼 Jobs
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <div className="loading-spinner">Loading...</div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div style={{ padding: '20px', background: '#fee', color: '#c33', borderRadius: '8px', margin: '20px 0' }}>
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Candidates Tab */}
        {!loading && !error && activeTab === 'candidates' && (
          <section className="settings-card">
            <h2 className="card-title">All Candidates ({candidates.length})</h2>
            {candidates.length === 0 ? (
              <p style={{ color: '#999', textAlign: 'center', padding: '20px' }}>No candidates found</p>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-table">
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
                        <td>{candidate.name}</td>
                        <td>{candidate.email}</td>
                        <td><span className="role-badge candidate">{candidate.role}</span></td>
                        <td>
                          <button 
                            className="btn-delete-small"
                            onClick={() => handleDeleteCandidate(candidate.id, candidate.name)}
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
          </section>
        )}

        {/* Recruiters Tab */}
        {!loading && !error && activeTab === 'recruiters' && (
          <section className="settings-card">
            <h2 className="card-title">All Recruiters ({recruiters.length})</h2>
            {recruiters.length === 0 ? (
              <p style={{ color: '#999', textAlign: 'center', padding: '20px' }}>No recruiters found</p>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-table">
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
                    {recruiters.map((recruiter) => (
                      <tr key={recruiter.id}>
                        <td>{recruiter.id}</td>
                        <td>{recruiter.name}</td>
                        <td>{recruiter.email}</td>
                        <td><span className="role-badge recruiter">{recruiter.role}</span></td>
                        <td>
                          <button 
                            className="btn-delete-small"
                            onClick={() => handleDeleteRecruiter(recruiter.id, recruiter.name)}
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
          </section>
        )}

        {/* Jobs Tab */}
        {!loading && !error && activeTab === 'jobs' && (
          <section className="settings-card">
            <h2 className="card-title">All Jobs ({jobs.length})</h2>
            {jobs.length === 0 ? (
              <p style={{ color: '#999', textAlign: 'center', padding: '20px' }}>No jobs found</p>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Title</th>
                      <th>Recruiter</th>
                      <th>Skills</th>
                      <th>Experience</th>
                      <th>Applications</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.map((job) => (
                      <tr key={job.id}>
                        <td>{job.id}</td>
                        <td>{job.title}</td>
                        <td>{job.recruiter_name}</td>
                        <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {job.skills}
                        </td>
                        <td>{job.experience}</td>
                        <td>{job.total_applications}</td>
                        <td>
                          <button 
                            className="btn-delete-small"
                            onClick={() => handleDeleteJob(job.id, job.title)}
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
          </section>
        )}
      </div>
    </div>
  );
}

export default Settings;
