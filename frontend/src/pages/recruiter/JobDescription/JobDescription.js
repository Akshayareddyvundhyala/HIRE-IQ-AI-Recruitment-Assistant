import React, { useState, useEffect } from 'react';
import { createJob, getJobs, updateJob, deleteJob } from '../../../services/jobService';
import './JobDescription.css';

/**
 * Job Description Management Page Component
 * Create and manage job descriptions for AI resume matching
 */
function JobDescription() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  // API states for job creation
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState('');
  const [createSuccess, setCreateSuccess] = useState('');
  const [createdJobId, setCreatedJobId] = useState(null);

  // API states for fetching jobs
  const [jobs, setJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [fetchError, setFetchError] = useState('');

  // Action states (Modals)
  const [viewingJob, setViewingJob] = useState(null);
  const [editingJob, setEditingJob] = useState(null);
  const [editFormData, setEditFormData] = useState({
    title: '',
    skills: '',
    experience: '',
    description: '',
    status: 'active'
  });
  const [deletingJob, setDeletingJob] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionAlert, setActionAlert] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    jobTitle: '',
    companyName: '',
    department: '',
    employmentType: 'Full Time',
    location: '',
    experienceRequired: '',
    salaryRange: '',
    applicationDeadline: '',
    requiredSkills: '',
    preferredSkills: '',
    educationRequirement: '',
    jobDescription: ''
  });

  // Load jobs on component mount
  useEffect(() => {
    loadJobs();
  }, []);

  /**
   * Fetch jobs from backend
   */
  const loadJobs = async () => {
    setLoadingJobs(true);
    setFetchError('');
    try {
      const result = await getJobs();
      setJobs(result.data || []);
    } catch (error) {
      console.error('Failed to load jobs:', error);
      setFetchError('Failed to load jobs: ' + error.message);
    } finally {
      setLoadingJobs(false);
    }
  };

  // Calculate statistics from real jobs
  const calculateStats = () => {
    const total = jobs.length;
    const active = jobs.filter(j => (j.status || 'active').toLowerCase() === 'active').length;
    const closed = jobs.filter(j => (j.status || '').toLowerCase() === 'closed').length;
    return {
      total,
      active,
      draft: 0,
      closed
    };
  };

  const stats = calculateStats();

  const statsData = [
    {
      icon: '📋',
      number: stats.total.toString(),
      title: 'Total Jobs',
      description: 'All job postings',
      color: '#4F46E5'
    },
    {
      icon: '✅',
      number: stats.active.toString(),
      title: 'Active Jobs',
      description: 'Currently accepting applications',
      color: '#10B981'
    },
    {
      icon: '📝',
      number: stats.draft.toString(),
      title: 'Draft Jobs',
      description: 'Pending review',
      color: '#F59E0B'
    },
    {
      icon: '🔒',
      number: stats.closed.toString(),
      title: 'Closed Jobs',
      description: 'No longer accepting',
      color: '#6B7280'
    }
  ];

  // Filter jobs
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title && job.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSaveDraft = (e) => {
    e.preventDefault();
    alert('Job saved as draft! (Draft feature not yet implemented in backend)');
  };

  const handlePublishJob = async (e) => {
    e.preventDefault();
    setCreateError('');
    setCreateSuccess('');
    
    // Validation
    if (!formData.jobTitle || !formData.requiredSkills || !formData.experienceRequired || !formData.jobDescription) {
      setCreateError('Please fill in all required fields (Job Title, Required Skills, Experience, Description)');
      return;
    }

    setIsCreating(true);

    try {
      const result = await createJob(formData);
      setCreatedJobId(result.data.id);
      setCreateSuccess(`Job "${formData.jobTitle}" published successfully! Job ID: ${result.data.id}`);
      
      // Reload jobs list
      await loadJobs();
      
      // Reset form after success
      setTimeout(() => {
        handleResetForm();
        setCreateSuccess('');
        setCreatedJobId(null);
      }, 3000);
    } catch (error) {
      console.error('Job creation error:', error);
      setCreateError(error.message || 'Failed to create job. Please try again.');
    } finally {
      setIsCreating(false);
    }
  };

  const handleResetForm = () => {
    setFormData({
      jobTitle: '',
      companyName: '',
      department: '',
      employmentType: 'Full Time',
      location: '',
      experienceRequired: '',
      salaryRange: '',
      applicationDeadline: '',
      requiredSkills: '',
      preferredSkills: '',
      educationRequirement: '',
      jobDescription: ''
    });
    setCreateError('');
    setCreateSuccess('');
    setCreatedJobId(null);
  };

  // Handle file upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile({
        name: file.name,
        size: (file.size / 1024).toFixed(2) + ' KB',
        type: file.type
      });
      
      // Simulate upload progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setUploadProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
        }
      }, 200);
    }
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setUploadProgress(0);
  };

  const handleAnalyzeJD = () => {
    alert('Analyzing job description... (UI only)');
  };

  // Handle job actions
  const handleViewJob = (job) => {
    setSelectedJob(job);
    setViewingJob(job);
  };

  const handleCloseView = () => {
    setViewingJob(null);
  };

  // Open Edit Modal
  const handleEditJob = (job) => {
    setEditingJob(job);
    setEditFormData({
      title: job.title || '',
      skills: job.skills || '',
      experience: job.experience || '',
      description: job.description || '',
      status: job.status || 'active'
    });
    setViewingJob(null);
  };

  const handleCloseEdit = () => {
    setEditingJob(null);
  };

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Save Edits to Backend
  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingJob) return;

    if (!editFormData.title.trim() || !editFormData.skills.trim() || !editFormData.description.trim()) {
      setActionAlert({
        type: 'error',
        message: 'Please fill in required fields (Title, Skills, Description)'
      });
      return;
    }

    setActionLoading(true);
    try {
      const result = await updateJob(editingJob.id, {
        title: editFormData.title,
        skills: editFormData.skills,
        experience: editFormData.experience,
        description: editFormData.description,
        status: editFormData.status,
        recruiter_id: editingJob.recruiter_id
      });

      const updatedJob = result.data || {
        ...editingJob,
        ...editFormData
      };

      // Update in local state
      setJobs(prevJobs => prevJobs.map(j => j.id === editingJob.id ? { ...j, ...updatedJob } : j));

      if (selectedJob && selectedJob.id === editingJob.id) {
        setSelectedJob(prev => ({ ...prev, ...updatedJob }));
      }

      setEditingJob(null);
      setActionAlert({
        type: 'success',
        message: `Job "${editFormData.title}" (ID: ${editingJob.id}) updated successfully!`
      });
      setTimeout(() => setActionAlert(null), 5000);
    } catch (error) {
      console.error('Failed to update job:', error);
      setActionAlert({
        type: 'error',
        message: error.message || 'Failed to update job. Please try again.'
      });
    } finally {
      setActionLoading(false);
    }
  };

  // Open Delete Confirmation
  const handleDeleteJob = (job) => {
    setDeletingJob(job);
    setViewingJob(null);
  };

  const handleCloseDelete = () => {
    setDeletingJob(null);
  };

  // Confirm Delete to Backend
  const handleConfirmDelete = async () => {
    if (!deletingJob) return;

    setActionLoading(true);
    try {
      await deleteJob(deletingJob.id);

      // Remove from local state
      setJobs(prevJobs => prevJobs.filter(j => j.id !== deletingJob.id));

      if (selectedJob && selectedJob.id === deletingJob.id) {
        setSelectedJob(null);
      }

      const deletedTitle = deletingJob.title;
      setDeletingJob(null);
      setActionAlert({
        type: 'success',
        message: `Job "${deletedTitle}" was deleted successfully.`
      });
      setTimeout(() => setActionAlert(null), 5000);
    } catch (error) {
      console.error('Failed to delete job:', error);
      setActionAlert({
        type: 'error',
        message: error.message || 'Failed to delete job. Please try again.'
      });
    } finally {
      setActionLoading(false);
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="job-description-page">
      {/* Page Header */}
      <div className="jd-header">
        <div>
          <h1>Job Description Management</h1>
          <p className="jd-subtitle">Create and manage job descriptions for AI resume matching</p>
        </div>
      </div>

      {/* SECTION 1: Statistics Cards */}
      <section className="jd-stats-section">
        <div className="stats-grid">
          {statsData.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon" style={{ color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-content">
                <h3 className="stat-number" style={{ color: stat.color }}>{stat.number}</h3>
                <p className="stat-title">{stat.title}</p>
                <p className="stat-description">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="jd-content-grid">
        {/* Left Column */}
        <div className="jd-left-column">
          {/* SECTION 2: Create New Job Description */}
          <section className="jd-form-section">
            <div className="section-header">
              <h2>Create New Job Description</h2>
            </div>
            <form className="jd-form">
              {/* Error Message */}
              {createError && (
                <div style={{
                  padding: '12px',
                  marginBottom: '16px',
                  background: '#f8d7da',
                  border: '1px solid #f5c6cb',
                  borderRadius: '8px',
                  color: '#721c24'
                }}>
                  ⚠ {createError}
                </div>
              )}

              {/* Success Message */}
              {createSuccess && (
                <div style={{
                  padding: '12px',
                  marginBottom: '16px',
                  background: '#d4edda',
                  border: '1px solid #c3e6cb',
                  borderRadius: '8px',
                  color: '#155724'
                }}>
                  ✅ {createSuccess}
                </div>
              )}

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="jobTitle">Job Title *</label>
                  <input
                    type="text"
                    id="jobTitle"
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleInputChange}
                    placeholder="e.g., Senior Frontend Developer"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="companyName">Company Name *</label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="e.g., Tech Corp"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="department">Department *</label>
                  <input
                    type="text"
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    placeholder="e.g., Engineering"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="employmentType">Employment Type *</label>
                  <select
                    id="employmentType"
                    name="employmentType"
                    value={formData.employmentType}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Full Time">Full Time</option>
                    <option value="Part Time">Part Time</option>
                    <option value="Internship">Internship</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="location">Location *</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., San Francisco, CA (Remote)"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="experienceRequired">Experience Required *</label>
                  <input
                    type="text"
                    id="experienceRequired"
                    name="experienceRequired"
                    value={formData.experienceRequired}
                    onChange={handleInputChange}
                    placeholder="e.g., 3-5 years"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="salaryRange">Salary Range *</label>
                  <input
                    type="text"
                    id="salaryRange"
                    name="salaryRange"
                    value={formData.salaryRange}
                    onChange={handleInputChange}
                    placeholder="e.g., $80,000 - $120,000"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="applicationDeadline">Application Deadline *</label>
                  <input
                    type="date"
                    id="applicationDeadline"
                    name="applicationDeadline"
                    value={formData.applicationDeadline}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="requiredSkills">Required Skills *</label>
                <input
                  type="text"
                  id="requiredSkills"
                  name="requiredSkills"
                  value={formData.requiredSkills}
                  onChange={handleInputChange}
                  placeholder="e.g., JavaScript, React, Node.js (comma separated)"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="preferredSkills">Preferred Skills</label>
                <input
                  type="text"
                  id="preferredSkills"
                  name="preferredSkills"
                  value={formData.preferredSkills}
                  onChange={handleInputChange}
                  placeholder="e.g., TypeScript, Docker, AWS"
                />
              </div>

              <div className="form-group">
                <label htmlFor="educationRequirement">Education Requirement *</label>
                <input
                  type="text"
                  id="educationRequirement"
                  name="educationRequirement"
                  value={formData.educationRequirement}
                  onChange={handleInputChange}
                  placeholder="e.g., Bachelor's in Computer Science"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="jobDescription">Job Description *</label>
                <textarea
                  id="jobDescription"
                  name="jobDescription"
                  value={formData.jobDescription}
                  onChange={handleInputChange}
                  placeholder="Describe the role, responsibilities, and what you're looking for..."
                  rows="8"
                  required
                ></textarea>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-draft" onClick={handleSaveDraft}>
                  <span className="btn-icon">💾</span>
                  Save Draft
                </button>
                <button 
                  type="button" 
                  className="btn-publish" 
                  onClick={handlePublishJob}
                  disabled={isCreating}
                  style={{ opacity: isCreating ? 0.6 : 1, cursor: isCreating ? 'not-allowed' : 'pointer' }}
                >
                  <span className="btn-icon">{isCreating ? '⏳' : '🚀'}</span>
                  {isCreating ? 'Publishing...' : 'Publish Job'}
                </button>
                <button type="button" className="btn-reset" onClick={handleResetForm}>
                  <span className="btn-icon">🔄</span>
                  Reset
                </button>
              </div>
            </form>
          </section>

          {/* SECTION 3: Upload Job Description */}
          <section className="jd-upload-section">
            <div className="section-header">
              <h2>Upload Job Description</h2>
            </div>
            <div className="upload-card">
              {!uploadedFile ? (
                <label htmlFor="fileUpload" className="upload-area">
                  <div className="upload-icon">📁</div>
                  <h3>Drop your file here or click to browse</h3>
                  <p>Supported formats: PDF, DOC, DOCX</p>
                  <input
                    type="file"
                    id="fileUpload"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    style={{ display: 'none' }}
                  />
                </label>
              ) : (
                <div className="file-uploaded">
                  <div className="file-info">
                    <div className="file-icon">📄</div>
                    <div className="file-details">
                      <p className="file-name">{uploadedFile.name}</p>
                      <p className="file-size">{uploadedFile.size}</p>
                    </div>
                  </div>
                  <div className="upload-progress-container">
                    <div className="upload-progress-bar">
                      <div 
                        className="upload-progress-fill" 
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                    <p className="progress-text">{uploadProgress}%</p>
                  </div>
                  <div className="file-actions">
                    <button className="btn-remove" onClick={handleRemoveFile}>
                      <span className="btn-icon">🗑️</span>
                      Remove File
                    </button>
                    <button className="btn-analyze" onClick={handleAnalyzeJD}>
                      <span className="btn-icon">🔍</span>
                      Analyze JD
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* SECTION 4: Recent Job Descriptions */}
          <section className="jd-table-section">
            <div className="section-header">
              <h2>All Job Descriptions</h2>
            </div>
            
            {/* Action Alert Banner */}
            {actionAlert && (
              <div className={`action-alert action-alert-${actionAlert.type}`}>
                <span className="action-alert-icon">{actionAlert.type === 'success' ? '✅' : '⚠'}</span>
                <span className="action-alert-text">{actionAlert.message}</span>
                <button 
                  type="button" 
                  className="action-alert-close" 
                  onClick={() => setActionAlert(null)}
                >
                  ✕
                </button>
              </div>
            )}
            
            {/* Loading State */}
            {loadingJobs && (
              <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                <div style={{ fontSize: '32px', marginBottom: '16px' }}>⏳</div>
                <div>Loading jobs...</div>
              </div>
            )}

            {/* Error State */}
            {fetchError && (
              <div style={{
                padding: '12px',
                marginBottom: '16px',
                background: '#f8d7da',
                border: '1px solid #f5c6cb',
                borderRadius: '8px',
                color: '#721c24'
              }}>
                ⚠ {fetchError}
              </div>
            )}

            {/* Empty State */}
            {!loadingJobs && !fetchError && filteredJobs.length === 0 && (
              <div style={{
                textAlign: 'center',
                padding: '60px 20px',
                background: '#FFFFFF',
                borderRadius: '12px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
              }}>
                <div style={{ fontSize: '64px', marginBottom: '16px' }}>📋</div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
                  No Jobs Yet
                </h3>
                <p style={{ color: '#6B7280', marginBottom: '24px' }}>
                  Create your first job description using the form above
                </p>
              </div>
            )}

            {/* Jobs Table */}
            {!loadingJobs && !fetchError && filteredJobs.length > 0 && (
              <div className="table-container">
                <table className="jd-table">
                  <thead>
                    <tr>
                      <th>Job ID</th>
                      <th>Job Title</th>
                      <th>Experience</th>
                      <th>Skills</th>
                      <th>Created Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredJobs.map(job => (
                      <tr key={job.id}>
                        <td>{job.id}</td>
                        <td className="job-title-cell">{job.title}</td>
                        <td>{job.experience || 'N/A'}</td>
                        <td>
                          <span style={{
                            fontSize: '0.875rem',
                            color: '#6B7280',
                            maxWidth: '200px',
                            display: 'inline-block',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}>
                            {job.skills || 'N/A'}
                          </span>
                        </td>
                        <td>{formatDate(job.created_at)}</td>
                        <td>
                          <div className="action-buttons">
                            <button 
                              className="action-btn view-btn" 
                              onClick={() => handleViewJob(job)}
                              title="View Details"
                            >
                              👁️
                            </button>
                            <button 
                              className="action-btn edit-btn" 
                              onClick={() => handleEditJob(job)}
                              title="Edit Job"
                            >
                              ✏️
                            </button>
                            <button 
                              className="action-btn delete-btn" 
                              onClick={() => handleDeleteJob(job)}
                              title="Delete Job"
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
            )}
          </section>
        </div>

        {/* Right Column */}
        <div className="jd-right-column">
          {/* SECTION 5: Quick Filters */}
          <section className="jd-filters-section">
            <div className="section-header">
              <h2>Search Jobs</h2>
            </div>
            <div className="search-container">
              <input
                type="text"
                className="search-input"
                placeholder="Search by job title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <span className="search-icon-right">🔍</span>
            </div>
          </section>

          {/* SECTION 6: Job Preview Card */}
          {selectedJob && (
            <section className="jd-preview-section">
              <div className="section-header">
                <h2>Job Preview</h2>
              </div>
              <div className="preview-card">
                <div className="preview-header">
                  <h3>{selectedJob.title}</h3>
                  <span className="preview-badge">ID: {selectedJob.id}</span>
                </div>

                <div className="preview-info">
                  <div className="preview-item">
                    <span className="preview-label">Experience:</span>
                    <span className="preview-value">{selectedJob.experience || 'N/A'}</span>
                  </div>
                  <div className="preview-item">
                    <span className="preview-label">Skills:</span>
                    <span className="preview-value">{selectedJob.skills || 'N/A'}</span>
                  </div>
                  {selectedJob.description && (
                    <div className="preview-item" style={{ display: 'block', marginTop: '16px' }}>
                      <span className="preview-label" style={{ display: 'block', marginBottom: '8px' }}>
                        Description:
                      </span>
                      <p style={{ color: '#374151', lineHeight: '1.6', margin: 0 }}>
                        {selectedJob.description}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

        </div>
      </div>


      {/* MODAL 1: View Job Details */}
      {viewingJob && (
        <div className="jd-modal-backdrop" onClick={handleCloseView}>
          <div className="jd-modal-content view-modal" onClick={(e) => e.stopPropagation()}>
            <div className="jd-modal-header">
              <div className="modal-title-wrap">
                <span className="modal-icon">📄</span>
                <div>
                  <h3>Job Details</h3>
                  <span className="modal-job-id">Job ID: #{viewingJob.id}</span>
                </div>
              </div>
              <button className="jd-modal-close" onClick={handleCloseView} title="Close">✕</button>
            </div>
            <div className="jd-modal-body">
              <div className="view-job-title-row">
                <h4>{viewingJob.title}</h4>
                <span className={`status-badge status-${(viewingJob.status || 'active').toLowerCase()}`}>
                  {viewingJob.status || 'Active'}
                </span>
              </div>

              <div className="view-grid">
                <div className="view-item">
                  <span className="view-label">💼 Experience:</span>
                  <span className="view-val">{viewingJob.experience || 'Not specified'}</span>
                </div>
                <div className="view-item">
                  <span className="view-label">👤 Recruiter ID:</span>
                  <span className="view-val">{viewingJob.recruiter_id || 'N/A'}</span>
                </div>
              </div>

              <div className="view-section-group">
                <span className="view-label">🛠️ Required Skills:</span>
                <div className="view-skills-chips">
                  {viewingJob.skills ? (
                    viewingJob.skills.split(',').map((skill, idx) => (
                      <span key={idx} className="skill-chip">{skill.trim()}</span>
                    ))
                  ) : (
                    <span style={{ color: '#9CA3AF' }}>None specified</span>
                  )}
                </div>
              </div>

              <div className="view-section-group">
                <span className="view-label">📝 Job Description:</span>
                <div className="view-description-box">
                  {viewingJob.description || 'No description provided.'}
                </div>
              </div>
            </div>
            <div className="jd-modal-footer">
              <button 
                type="button"
                className="btn-modal-action btn-modal-edit" 
                onClick={() => handleEditJob(viewingJob)}
              >
                ✏️ Edit Job
              </button>
              <button 
                type="button"
                className="btn-modal-action btn-modal-delete" 
                onClick={() => handleDeleteJob(viewingJob)}
              >
                🗑️ Delete Job
              </button>
              <button 
                type="button"
                className="btn-modal-action btn-modal-close-btn" 
                onClick={handleCloseView}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Edit Job */}
      {editingJob && (
        <div className="jd-modal-backdrop" onClick={handleCloseEdit}>
          <div className="jd-modal-content edit-modal" onClick={(e) => e.stopPropagation()}>
            <div className="jd-modal-header">
              <div className="modal-title-wrap">
                <span className="modal-icon">✏️</span>
                <div>
                  <h3>Edit Job Description</h3>
                  <span className="modal-job-id">Job ID: #{editingJob.id}</span>
                </div>
              </div>
              <button className="jd-modal-close" onClick={handleCloseEdit} title="Close">✕</button>
            </div>
            <form onSubmit={handleSaveEdit}>
              <div className="jd-modal-body">
                <div className="modal-form-group">
                  <label htmlFor="edit-title">Job Title *</label>
                  <input 
                    type="text" 
                    id="edit-title" 
                    name="title" 
                    value={editFormData.title} 
                    onChange={handleEditInputChange}
                    required 
                  />
                </div>
                <div className="modal-form-row">
                  <div className="modal-form-group">
                    <label htmlFor="edit-experience">Experience Required *</label>
                    <input 
                      type="text" 
                      id="edit-experience" 
                      name="experience" 
                      value={editFormData.experience} 
                      onChange={handleEditInputChange}
                      placeholder="e.g., 2-4 years"
                      required 
                    />
                  </div>
                  <div className="modal-form-group">
                    <label htmlFor="edit-status">Status</label>
                    <select 
                      id="edit-status" 
                      name="status" 
                      value={editFormData.status} 
                      onChange={handleEditInputChange}
                    >
                      <option value="active">Active</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>
                </div>
                <div className="modal-form-group">
                  <label htmlFor="edit-skills">Required Skills (comma separated) *</label>
                  <input 
                    type="text" 
                    id="edit-skills" 
                    name="skills" 
                    value={editFormData.skills} 
                    onChange={handleEditInputChange}
                    placeholder="e.g., Python, React, SQL"
                    required 
                  />
                </div>
                <div className="modal-form-group">
                  <label htmlFor="edit-description">Job Description *</label>
                  <textarea 
                    id="edit-description" 
                    name="description" 
                    value={editFormData.description} 
                    onChange={handleEditInputChange}
                    rows="6"
                    required 
                  />
                </div>
              </div>
              <div className="jd-modal-footer">
                <button 
                  type="button" 
                  className="btn-modal-action btn-modal-secondary" 
                  onClick={handleCloseEdit}
                  disabled={actionLoading}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn-modal-action btn-modal-primary"
                  disabled={actionLoading}
                >
                  {actionLoading ? 'Saving...' : '💾 Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Delete Confirmation */}
      {deletingJob && (
        <div className="jd-modal-backdrop" onClick={handleCloseDelete}>
          <div className="jd-modal-content delete-modal" onClick={(e) => e.stopPropagation()}>
            <div className="jd-modal-header danger-header">
              <div className="modal-title-wrap">
                <span className="modal-icon">⚠️</span>
                <div>
                  <h3>Delete Job Description</h3>
                  <span className="modal-job-id">Job ID: #{deletingJob.id}</span>
                </div>
              </div>
              <button className="jd-modal-close" onClick={handleCloseDelete} title="Close">✕</button>
            </div>
            <div className="jd-modal-body">
              <div className="delete-warning-box">
                <p className="delete-confirm-text">
                  Are you sure you want to delete <strong>"{deletingJob.title}"</strong>?
                </p>
                <p className="delete-subtext">
                  This will permanently remove this job posting and all candidate applications associated with it. This action cannot be undone.
                </p>
              </div>
            </div>
            <div className="jd-modal-footer">
              <button 
                type="button" 
                className="btn-modal-action btn-modal-secondary" 
                onClick={handleCloseDelete}
                disabled={actionLoading}
              >
                Cancel
              </button>
              <button 
                type="button" 
                className="btn-modal-action btn-modal-danger"
                onClick={handleConfirmDelete}
                disabled={actionLoading}
              >
                {actionLoading ? 'Deleting...' : '🗑️ Yes, Delete Job'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default JobDescription;
