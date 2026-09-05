import React, { useState, useEffect } from 'react';
import { createJob, getJobs } from '../../../services/jobService';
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
    // Since we don't have status field in backend, we'll just show total
    return {
      total,
      active: total, // All jobs are considered active for now
      draft: 0,
      closed: 0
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
  };

  const handleEditJob = (jobId) => {
    alert(`Edit job ${jobId} (Feature not yet implemented)`);
  };

  const handleDeleteJob = (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      alert(`Delete job ${jobId} (Feature not yet implemented)`);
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
                              title="View"
                            >
                              👁️
                            </button>
                            <button 
                              className="action-btn edit-btn" 
                              onClick={() => handleEditJob(job.id)}
                              title="Edit"
                            >
                              ✏️
                            </button>
                            <button 
                              className="action-btn delete-btn" 
                              onClick={() => handleDeleteJob(job.id)}
                              title="Delete"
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

          {/* SECTION 7: Tips Card */}
          <section className="jd-tips-section">
            <div className="section-header">
              <h2>Best Practices for Job Descriptions</h2>
            </div>
            <div className="tips-card">
              <ul className="tips-list">
                <li>
                  <span className="tip-icon">✔</span>
                  <span>Write clear and specific job titles</span>
                </li>
                <li>
                  <span className="tip-icon">✔</span>
                  <span>Mention all required technical skills</span>
                </li>
                <li>
                  <span className="tip-icon">✔</span>
                  <span>Specify years of experience needed</span>
                </li>
                <li>
                  <span className="tip-icon">✔</span>
                  <span>Keep descriptions concise and focused</span>
                </li>
                <li>
                  <span className="tip-icon">✔</span>
                  <span>Include salary range for transparency</span>
                </li>
                <li>
                  <span className="tip-icon">✔</span>
                  <span>Use inclusive language throughout</span>
                </li>
                <li>
                  <span className="tip-icon">✔</span>
                  <span>Highlight company culture and benefits</span>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default JobDescription;
