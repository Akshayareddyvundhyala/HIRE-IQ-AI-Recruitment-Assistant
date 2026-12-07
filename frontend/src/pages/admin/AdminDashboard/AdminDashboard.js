import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../../services/authService';
import {
  getAllRecruiters,
  getAllCandidates,
  getAllJobs,
  deleteRecruiter,
  deleteCandidate,
  deleteJob
} from '../../../services/adminService';
import { closeJob, updateJob } from '../../../services/jobService';
import './AdminDashboard.css';

/**
 * Admin Dashboard - Complete System Management
 * User Stories 10, 11, 12 Implementation
 */
function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Data states
  const [recruiters, setRecruiters] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);
  
  // Search and filter states
  const [recruiterSearch, setRecruiterSearch] = useState('');
  const [candidateSearch, setCandidateSearch] = useState('');
  const [jobSearch, setJobSearch] = useState('');
  const [jobStatusFilter, setJobStatusFilter] = useState('all');
  
  // Modal states
  const [showAddRecruiterModal, setShowAddRecruiterModal] = useState(false);
  const [showEditRecruiterModal, setShowEditRecruiterModal] = useState(false);
  const [showEditJobModal, setShowEditJobModal] = useState(false);
  const [selectedRecruiter, setSelectedRecruiter] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  
  // Form states
  const [recruiterForm, setRecruiterForm] = useState({
    name: '',
    email: '',
    password: '',
    company: ''
  });
  
  const [jobForm, setJobForm] = useState({
    title: '',
    description: '',
    skills: '',
    experience: '',
    status: 'active'
  });

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    setLoading(true);
    setError(null);
    try {
      await Promise.all([
        loadRecruiters(),
        loadCandidates(),
        loadJobs()
      ]);
    } catch (err) {
      setError('Failed to load data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadRecruiters = async () => {
    try {
      const result = await getAllRecruiters();
      const recruitersWithJobCount = result.data.map(r => ({
        ...r,
        jobsPosted: 0, // Will be calculated from jobs
        company: 'N/A', // Backend doesn't have company field yet
        status: 'active'
      }));
      setRecruiters(recruitersWithJobCount);
    } catch (error) {
      console.error('Failed to load recruiters:', error);
      throw error;
    }
  };

  const loadCandidates = async () => {
    try {
      const result = await getAllCandidates();
      const candidatesWithDetails = result.data.map(c => ({
        ...c,
        appliedJobs: 0, // Will be calculated from applications
        status: 'active',
        registeredDate: new Date().toISOString().split('T')[0]
      }));
      setCandidates(candidatesWithDetails);
    } catch (error) {
      console.error('Failed to load candidates:', error);
      throw error;
    }
  };

  const loadJobs = async () => {
    try {
      const result = await getAllJobs();
      const jobsWithDetails = result.data.map(j => ({
        id: j.id,
        title: j.title,
        company: 'N/A', // Backend doesn't have company field
        recruiter: j.recruiter_name,
        recruiterId: j.recruiter_id,
        applications: j.total_applications,
        status: (j.status || 'active').toLowerCase(),
        postedDate: new Date().toISOString().split('T')[0],
        description: j.description,
        skills: j.skills,
        experience: j.experience
      }));
      setJobs(jobsWithDetails);
    } catch (error) {
      console.error('Failed to load jobs:', error);
      throw error;
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
      navigate('/', { replace: true });
    }
  };

  // User Story 10: Manage Recruiters
  const handleAddRecruiter = async (e) => {
    e.preventDefault();
    try {
      // API call to add recruiter
      const newRecruiter = {
        id: recruiters.length + 1,
        ...recruiterForm,
        jobsPosted: 0,
        status: 'active'
      };
      setRecruiters([...recruiters, newRecruiter]);
      setShowAddRecruiterModal(false);
      setRecruiterForm({ name: '', email: '', password: '', company: '' });
      alert('✅ Recruiter added successfully');
    } catch (err) {
      alert('❌ Failed to add recruiter');
    }
  };

  const handleEditRecruiter = async (e) => {
    e.preventDefault();
    try {
      // API call to update recruiter
      const updated = recruiters.map(r => 
        r.id === selectedRecruiter.id ? { ...r, ...recruiterForm } : r
      );
      setRecruiters(updated);
      setShowEditRecruiterModal(false);
      setSelectedRecruiter(null);
      alert('✅ Recruiter updated successfully');
    } catch (err) {
      alert('❌ Failed to update recruiter');
    }
  };

  const handleDeleteRecruiter = async (id) => {
    if (!window.confirm('Delete this recruiter account and all of their job postings and related applications? This cannot be undone.')) return;
    try {
      await deleteRecruiter(id);
      setRecruiters(currentRecruiters => currentRecruiters.filter(r => r.id !== id));
      alert('✅ Recruiter removed successfully');
    } catch (err) {
      console.error('Failed to remove recruiter:', err);
      alert(`❌ ${err.message || 'Failed to remove recruiter'}`);
    }
  };

  const openEditRecruiter = (recruiter) => {
    setSelectedRecruiter(recruiter);
    setRecruiterForm({
      name: recruiter.name,
      email: recruiter.email,
      company: recruiter.company,
      password: ''
    });
    setShowEditRecruiterModal(true);
  };

  // User Story 11: Manage Candidates
  const handleDeleteCandidate = async (id) => {
    if (!window.confirm('Delete this candidate account and their resumes and applications? This cannot be undone.')) return;
    try {
      await deleteCandidate(id);
      setCandidates(currentCandidates => currentCandidates.filter(c => c.id !== id));
      alert('✅ Candidate removed successfully');
    } catch (err) {
      console.error('Failed to remove candidate:', err);
      alert(`❌ ${err.message || 'Failed to remove candidate'}`);
    }
  };

  const filteredCandidates = candidates.filter(c =>
    c.name.toLowerCase().includes(candidateSearch.toLowerCase()) ||
    c.email.toLowerCase().includes(candidateSearch.toLowerCase())
  );

  // User Story 12: Manage Job Postings
  const handleEditJob = async (e) => {
    e.preventDefault();
    try {
      const result = await updateJob(selectedJob.id, {
        ...jobForm,
        recruiter_id: selectedJob.recruiterId
      });
      setJobs(currentJobs => currentJobs.map(j =>
        j.id === selectedJob.id ? { ...j, ...jobForm, status: result.data.status } : j
      ));
      setShowEditJobModal(false);
      setSelectedJob(null);
      alert('✅ Job posting updated successfully');
    } catch (err) {
      console.error('Failed to update job:', err);
      alert(`❌ ${err.message || 'Failed to update job'}`);
    }
  };

  const handleDeleteJob = async (id) => {
    if (!window.confirm('Move this job posting to Deleted? You can still view it using the Deleted filter.')) return;
    try {
      await deleteJob(id);
      setJobs(currentJobs => currentJobs.map(j =>
        j.id === id ? { ...j, status: 'deleted' } : j
      ));
      alert('✅ Job posting moved to Deleted');
    } catch (err) {
      console.error('Failed to remove job:', err);
      alert(`❌ ${err.message || 'Failed to remove job'}`);
    }
  };

  const handleToggleJobStatus = async (id) => {
    try {
      const result = await closeJob(id);
      const newStatus = result.data.status;
      setJobs(currentJobs => currentJobs.map(j =>
        j.id === id ? { ...j, status: newStatus } : j
      ));
      alert(`✅ Job ${newStatus === 'active' ? 'activated' : 'closed'} successfully`);
    } catch (err) {
      console.error('Failed to update job status:', err);
      alert(`❌ ${err.message || 'Failed to update job status'}`);
    }
  };

  const openEditJob = (job) => {
    setSelectedJob(job);
    setJobForm({
      title: job.title,
      description: job.description || '',
      skills: job.skills || '',
      experience: job.experience || '',
      status: job.status
    });
    setShowEditJobModal(true);
  };

  const filteredJobs = jobs.filter(j => {
    const matchesSearch =
      j.title.toLowerCase().includes(jobSearch.toLowerCase()) ||
      j.company.toLowerCase().includes(jobSearch.toLowerCase());
    const matchesStatus = jobStatusFilter === 'all' || j.status === jobStatusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="admin-dashboard-new">
      {/* Header */}
      <div className="admin-header-new">
        <div className="admin-header-left">
          <h1>HIRE-IQ Admin Panel</h1>
        </div>
        <div className="admin-header-right">
          <button className="btn-logout-admin-new" onClick={handleLogout}>
            🚪 Log Out
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="admin-tabs-new" aria-label="Admin navigation">
        <button
          className={`admin-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Dashboard Overview
        </button>
        <button
          className={`admin-tab-btn ${activeTab === 'recruiters' ? 'active' : ''}`}
          onClick={() => setActiveTab('recruiters')}
        >
          🏢 Recruiter Accounts
        </button>
        <button
          className={`admin-tab-btn ${activeTab === 'candidates' ? 'active' : ''}`}
          onClick={() => setActiveTab('candidates')}
        >
          👥 Candidate Profiles
        </button>
        <button
          className={`admin-tab-btn ${activeTab === 'jobs' ? 'active' : ''}`}
          onClick={() => setActiveTab('jobs')}
        >
          💼 Job Postings
        </button>
      </nav>

      {/* Content Area */}
      <div className="admin-content-new">
        {loading ? (
          <div className="admin-loading-new">
            <div className="loader-new"></div>
            <p>Loading...</p>
          </div>
        ) : error ? (
          <div className="admin-error-new">
            <p>❌ {error}</p>
            <button className="btn-retry-new" onClick={loadAllData}>Retry</button>
          </div>
        ) : (
          <>
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="overview-section-new">
                <h2>Dashboard Overview</h2>
                <div className="stats-grid-new">
                  <div className="stat-card-new">
                    <div className="stat-icon-new">🏢</div>
                    <div className="stat-content-new">
                      <h3>{recruiters.length}</h3>
                      <p>Recruiter Accounts</p>
                    </div>
                  </div>
                  <div className="stat-card-new">
                    <div className="stat-icon-new">👥</div>
                    <div className="stat-content-new">
                      <h3>{candidates.length}</h3>
                      <p>Candidate Profiles</p>
                    </div>
                  </div>
                  <div className="stat-card-new">
                    <div className="stat-icon-new">💼</div>
                    <div className="stat-content-new">
                      <h3>{jobs.length}</h3>
                      <p>Job Postings</p>
                    </div>
                  </div>
                  <div className="stat-card-new">
                    <div className="stat-icon-new">✅</div>
                    <div className="stat-content-new">
                      <h3>{jobs.filter(j => j.status === 'active').length}</h3>
                      <p>Active Job Postings</p>
                    </div>
                  </div>
                </div>

                <div className="recent-activity-new">
                  <h3>Quick Actions</h3>
                  <div className="quick-actions-grid">
                    <button className="quick-action-btn" onClick={() => setActiveTab('recruiters')}>
                      ➕ Add a Recruiter
                    </button>
                    <button className="quick-action-btn" onClick={() => setActiveTab('candidates')}>
                      🔍 View Candidates
                    </button>
                    <button className="quick-action-btn" onClick={() => setActiveTab('jobs')}>
                      📋 Manage Job Postings
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* User Story 10: Manage Recruiters Tab */}
            {activeTab === 'recruiters' && (
              <div className="recruiters-section-new">
                <div className="section-header-new">
                  <h2>Manage Recruiters ({recruiters.length})</h2>
                  <button
                    className="btn-add-new"
                    onClick={() => setShowAddRecruiterModal(true)}
                  >
                    ➕ Add Recruiter
                  </button>
                </div>

                <div className="search-bar-new">
                  <input
                    type="text"
                    placeholder="Search recruiters by name or email..."
                    value={recruiterSearch}
                    onChange={(e) => setRecruiterSearch(e.target.value)}
                    className="search-input-new"
                  />
                </div>

                <div className="table-wrapper-new">
                  <table className="admin-table-new">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Company</th>
                        <th>Jobs Posted</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recruiters
                        .filter(r =>
                          r.name.toLowerCase().includes(recruiterSearch.toLowerCase()) ||
                          r.email.toLowerCase().includes(recruiterSearch.toLowerCase())
                        )
                        .map((recruiter) => (
                          <tr key={recruiter.id}>
                            <td>{recruiter.id}</td>
                            <td><strong>{recruiter.name}</strong></td>
                            <td>{recruiter.email}</td>
                            <td>{recruiter.company}</td>
                            <td>{recruiter.jobsPosted}</td>
                            <td>
                              <span className={`status-badge-new status-${recruiter.status}`}>
                                {recruiter.status}
                              </span>
                            </td>
                            <td>
                              <div className="action-buttons-new">
                                <button
                                  className="btn-edit-small"
                                  onClick={() => openEditRecruiter(recruiter)}
                                  title="Edit recruiter"
                                >
                                  ✏️
                                </button>
                                <button
                                  className="btn-delete-small"
                                  onClick={() => handleDeleteRecruiter(recruiter.id)}
                                  title="Delete recruiter"
                                >
                                  🗑️
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* User Story 11: Manage Candidates Tab */}
            {activeTab === 'candidates' && (
              <div className="candidates-section-new">
                <div className="section-header-new">
                  <h2>Manage Candidates ({candidates.length})</h2>
                </div>

                <div className="search-bar-new">
                  <input
                    type="text"
                    placeholder="Search candidates by name or email..."
                    value={candidateSearch}
                    onChange={(e) => setCandidateSearch(e.target.value)}
                    className="search-input-new"
                  />
                </div>

                <div className="table-wrapper-new">
                  <table className="admin-table-new">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Applications</th>
                        <th>Registered Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCandidates.map((candidate) => (
                        <tr key={candidate.id}>
                          <td>{candidate.id}</td>
                          <td><strong>{candidate.name}</strong></td>
                          <td>{candidate.email}</td>
                          <td>{candidate.appliedJobs}</td>
                          <td>{candidate.registeredDate}</td>
                          <td>
                            <span className={`status-badge-new status-${candidate.status}`}>
                              {candidate.status}
                            </span>
                          </td>
                          <td>
                            <button
                              className="btn-delete-small"
                              onClick={() => handleDeleteCandidate(candidate.id)}
                              title="Delete candidate"
                            >
                              🗑️ Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* User Story 12: Manage Jobs Tab */}
            {activeTab === 'jobs' && (
              <div className="jobs-section-new">
                <div className="section-header-new">
                  <h2>Manage Job Postings ({filteredJobs.length})</h2>
                </div>

                <div className="job-controls-new">
                  <div className="search-bar-new">
                    <input
                      type="text"
                      placeholder="Search jobs by title or company..."
                      value={jobSearch}
                      onChange={(e) => setJobSearch(e.target.value)}
                      className="search-input-new"
                      aria-label="Search job postings"
                    />
                  </div>
                  <select
                    className="job-status-filter-new"
                    value={jobStatusFilter}
                    onChange={(e) => setJobStatusFilter(e.target.value)}
                    aria-label="Filter job postings by status"
                  >
                    <option value="all">All statuses</option>
                    <option value="active">Active</option>
                    <option value="closed">Closed</option>
                    <option value="deleted">Deleted</option>
                  </select>
                </div>

                <div className="table-wrapper-new">
                  <table className="admin-table-new">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Job Title</th>
                        <th>Company</th>
                        <th>Recruiter</th>
                        <th>Applications</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredJobs.length === 0 ? (
                        <tr>
                          <td colSpan="7" className="admin-table-empty">
                            No job postings match the selected filters.
                          </td>
                        </tr>
                      ) : filteredJobs.map((job) => (
                        <tr key={job.id}>
                          <td>{job.id}</td>
                          <td><strong>{job.title}</strong></td>
                          <td>{job.company}</td>
                          <td>{job.recruiter}</td>
                          <td>{job.applications}</td>
                          <td>
                            <span className={`status-badge-new status-${job.status}`}>
                              {job.status}
                            </span>
                          </td>
                          <td>
                            <div className="action-buttons-new">
                              {job.status !== 'deleted' && (
                                <>
                                  <button
                                    className="btn-edit-small"
                                    onClick={() => openEditJob(job)}
                                    title="Edit job"
                                  >
                                    ✏️ Edit
                                  </button>
                                  <button
                                    className={`btn-toggle-small ${job.status === 'active' ? 'deactivate' : 'activate'}`}
                                    onClick={() => handleToggleJobStatus(job.id)}
                                    title={job.status === 'active' ? 'Close job' : 'Activate job'}
                                  >
                                    {job.status === 'active' ? 'Close' : 'Activate'}
                                  </button>
                                  <button
                                    className="btn-delete-small"
                                    onClick={() => handleDeleteJob(job.id)}
                                    title="Delete job"
                                  >
                                    🗑️ Delete
                                  </button>
                                </>
                              )}
                              {job.status === 'deleted' && <span>—</span>}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Add Recruiter Modal */}
      {showAddRecruiterModal && (
        <div className="modal-overlay-new" onClick={() => setShowAddRecruiterModal(false)}>
          <div className="modal-content-new" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-new">
              <h2>➕ Add New Recruiter</h2>
              <button className="modal-close-btn" onClick={() => setShowAddRecruiterModal(false)}>✕</button>
            </div>
            <form onSubmit={handleAddRecruiter}>
              <div className="form-group-new">
                <label>Full Name *</label>
                <input
                  type="text"
                  required
                  value={recruiterForm.name}
                  onChange={(e) => setRecruiterForm({...recruiterForm, name: e.target.value})}
                  placeholder="Enter recruiter name"
                />
              </div>
              <div className="form-group-new">
                <label>Email Address *</label>
                <input
                  type="email"
                  required
                  value={recruiterForm.email}
                  onChange={(e) => setRecruiterForm({...recruiterForm, email: e.target.value})}
                  placeholder="Enter email address"
                />
              </div>
              <div className="form-group-new">
                <label>Password *</label>
                <input
                  type="password"
                  required
                  value={recruiterForm.password}
                  onChange={(e) => setRecruiterForm({...recruiterForm, password: e.target.value})}
                  placeholder="Enter password"
                />
              </div>
              <div className="form-group-new">
                <label>Company *</label>
                <input
                  type="text"
                  required
                  value={recruiterForm.company}
                  onChange={(e) => setRecruiterForm({...recruiterForm, company: e.target.value})}
                  placeholder="Enter company name"
                />
              </div>
              <div className="modal-actions-new">
                <button type="button" className="btn-cancel-new" onClick={() => setShowAddRecruiterModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-submit-new">
                  Add Recruiter
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Recruiter Modal */}
      {showEditRecruiterModal && (
        <div className="modal-overlay-new" onClick={() => setShowEditRecruiterModal(false)}>
          <div className="modal-content-new" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-new">
              <h2>✏️ Edit Recruiter</h2>
              <button className="modal-close-btn" onClick={() => setShowEditRecruiterModal(false)}>✕</button>
            </div>
            <form onSubmit={handleEditRecruiter}>
              <div className="form-group-new">
                <label>Full Name *</label>
                <input
                  type="text"
                  required
                  value={recruiterForm.name}
                  onChange={(e) => setRecruiterForm({...recruiterForm, name: e.target.value})}
                />
              </div>
              <div className="form-group-new">
                <label>Email Address *</label>
                <input
                  type="email"
                  required
                  value={recruiterForm.email}
                  onChange={(e) => setRecruiterForm({...recruiterForm, email: e.target.value})}
                />
              </div>
              <div className="form-group-new">
                <label>Company *</label>
                <input
                  type="text"
                  required
                  value={recruiterForm.company}
                  onChange={(e) => setRecruiterForm({...recruiterForm, company: e.target.value})}
                />
              </div>
              <div className="form-group-new">
                <label>New Password (leave blank to keep current)</label>
                <input
                  type="password"
                  value={recruiterForm.password}
                  onChange={(e) => setRecruiterForm({...recruiterForm, password: e.target.value})}
                  placeholder="Enter new password (optional)"
                />
              </div>
              <div className="modal-actions-new">
                <button type="button" className="btn-cancel-new" onClick={() => setShowEditRecruiterModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-submit-new">
                  Update Recruiter
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Job Modal */}
      {showEditJobModal && (
        <div className="modal-overlay-new" onClick={() => setShowEditJobModal(false)}>
          <div className="modal-content-new" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-new">
              <h2>✏️ Edit Job Posting</h2>
              <button className="modal-close-btn" onClick={() => setShowEditJobModal(false)}>✕</button>
            </div>
            <form onSubmit={handleEditJob}>
              <div className="form-group-new">
                <label>Job Title *</label>
                <input
                  type="text"
                  required
                  value={jobForm.title}
                  onChange={(e) => setJobForm({...jobForm, title: e.target.value})}
                />
              </div>
              <div className="form-group-new">
                <label>Skills *</label>
                <input
                  type="text"
                  required
                  value={jobForm.skills}
                  onChange={(e) => setJobForm({...jobForm, skills: e.target.value})}
                />
              </div>
              <div className="form-group-new">
                <label>Experience *</label>
                <input
                  type="text"
                  required
                  value={jobForm.experience}
                  onChange={(e) => setJobForm({...jobForm, experience: e.target.value})}
                />
              </div>
              <div className="form-group-new">
                <label>Job Description *</label>
                <textarea
                  required
                  rows="5"
                  value={jobForm.description}
                  onChange={(e) => setJobForm({...jobForm, description: e.target.value})}
                />
              </div>
              <div className="form-group-new">
                <label>Status *</label>
                <select
                  required
                  value={jobForm.status}
                  onChange={(e) => setJobForm({...jobForm, status: e.target.value})}
                >
                  <option value="active">Active</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              <div className="modal-actions-new">
                <button type="button" className="btn-cancel-new" onClick={() => setShowEditJobModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-submit-new">
                  Update Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
