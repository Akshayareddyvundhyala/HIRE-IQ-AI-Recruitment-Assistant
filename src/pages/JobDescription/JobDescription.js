import React, { useState } from 'react';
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

  // Statistics data
  const statsData = [
    {
      icon: '📋',
      number: '47',
      title: 'Total Jobs',
      description: 'All job postings',
      color: '#4F46E5'
    },
    {
      icon: '✅',
      number: '32',
      title: 'Active Jobs',
      description: 'Currently accepting applications',
      color: '#10B981'
    },
    {
      icon: '📝',
      number: '8',
      title: 'Draft Jobs',
      description: 'Pending review',
      color: '#F59E0B'
    },
    {
      icon: '🔒',
      number: '7',
      title: 'Closed Jobs',
      description: 'No longer accepting',
      color: '#6B7280'
    }
  ];

  // Recent jobs data
  const recentJobs = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      department: 'Engineering',
      experience: '5-7 years',
      applicants: 124,
      status: 'Active',
      createdDate: '2024-01-15'
    },
    {
      id: 2,
      title: 'Product Manager',
      department: 'Product',
      experience: '4-6 years',
      applicants: 89,
      status: 'Active',
      createdDate: '2024-01-14'
    },
    {
      id: 3,
      title: 'UX/UI Designer',
      department: 'Design',
      experience: '3-5 years',
      applicants: 156,
      status: 'Active',
      createdDate: '2024-01-13'
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      department: 'Engineering',
      experience: '4-6 years',
      applicants: 78,
      status: 'Active',
      createdDate: '2024-01-12'
    },
    {
      id: 5,
      title: 'Data Scientist',
      department: 'Analytics',
      experience: '3-5 years',
      applicants: 92,
      status: 'Draft',
      createdDate: '2024-01-11'
    },
    {
      id: 6,
      title: 'Marketing Manager',
      department: 'Marketing',
      experience: '5-7 years',
      applicants: 64,
      status: 'Active',
      createdDate: '2024-01-10'
    },
    {
      id: 7,
      title: 'Frontend Developer',
      department: 'Engineering',
      experience: '2-4 years',
      applicants: 143,
      status: 'Active',
      createdDate: '2024-01-09'
    },
    {
      id: 8,
      title: 'Sales Executive',
      department: 'Sales',
      experience: '3-5 years',
      applicants: 57,
      status: 'Closed',
      createdDate: '2024-01-08'
    },
    {
      id: 9,
      title: 'HR Business Partner',
      department: 'HR',
      experience: '4-6 years',
      applicants: 41,
      status: 'Active',
      createdDate: '2024-01-07'
    },
    {
      id: 10,
      title: 'Backend Developer',
      department: 'Engineering',
      experience: '3-5 years',
      applicants: 118,
      status: 'Draft',
      createdDate: '2024-01-06'
    },
    {
      id: 11,
      title: 'QA Automation Engineer',
      department: 'Quality',
      experience: '2-4 years',
      applicants: 73,
      status: 'Active',
      createdDate: '2024-01-05'
    },
    {
      id: 12,
      title: 'Content Writer',
      department: 'Marketing',
      experience: '1-3 years',
      applicants: 85,
      status: 'Closed',
      createdDate: '2024-01-04'
    }
  ];

  // Sample job preview data
  const sampleJobPreview = {
    title: 'Senior Full Stack Developer',
    company: 'Tech Innovations Inc.',
    location: 'San Francisco, CA (Remote)',
    employmentType: 'Full Time',
    requiredSkills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'AWS'],
    preferredSkills: ['TypeScript', 'Docker', 'Kubernetes', 'GraphQL'],
    responsibilities: [
      'Design and develop scalable web applications',
      'Lead technical architecture decisions',
      'Mentor junior developers',
      'Collaborate with product and design teams',
      'Implement best practices and code reviews'
    ],
    qualifications: [
      "Bachelor's degree in Computer Science or equivalent",
      '5+ years of full-stack development experience',
      'Strong proficiency in React and Node.js',
      'Experience with cloud platforms (AWS, Azure, or GCP)',
      'Excellent problem-solving skills'
    ],
    salary: '$120,000 - $160,000 per year',
    deadline: 'February 28, 2024'
  };

  // Filter jobs
  const filteredJobs = recentJobs.filter(job => {
    const matchesFilter = activeFilter === 'All' || 
                         (activeFilter === 'Active' && job.status === 'Active') ||
                         (activeFilter === 'Draft' && job.status === 'Draft') ||
                         (activeFilter === 'Closed' && job.status === 'Closed');
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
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
    alert('Job saved as draft!');
  };

  const handlePublishJob = (e) => {
    e.preventDefault();
    alert('Job published successfully!');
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
    alert(`Edit job ${jobId} (UI only)`);
  };

  const handleDeleteJob = (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      alert(`Job ${jobId} deleted (UI only)`);
    }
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
                <button type="button" className="btn-publish" onClick={handlePublishJob}>
                  <span className="btn-icon">🚀</span>
                  Publish Job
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
              <h2>Recent Job Descriptions</h2>
            </div>
            <div className="table-container">
              <table className="jd-table">
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Department</th>
                    <th>Experience</th>
                    <th>Applicants</th>
                    <th>Status</th>
                    <th>Created Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredJobs.map(job => (
                    <tr key={job.id}>
                      <td className="job-title-cell">{job.title}</td>
                      <td>{job.department}</td>
                      <td>{job.experience}</td>
                      <td>
                        <span className="applicants-badge">{job.applicants}</span>
                      </td>
                      <td>
                        <span className={`status-badge status-${job.status.toLowerCase()}`}>
                          {job.status}
                        </span>
                      </td>
                      <td>{job.createdDate}</td>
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
          </section>
        </div>

        {/* Right Column */}
        <div className="jd-right-column">
          {/* SECTION 6: Quick Filters */}
          <section className="jd-filters-section">
            <div className="section-header">
              <h2>Quick Filters</h2>
            </div>
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${activeFilter === 'All' ? 'active' : ''}`}
                onClick={() => setActiveFilter('All')}
              >
                <span className="filter-icon">📋</span>
                All Jobs
              </button>
              <button 
                className={`filter-btn ${activeFilter === 'Active' ? 'active' : ''}`}
                onClick={() => setActiveFilter('Active')}
              >
                <span className="filter-icon">✅</span>
                Active Jobs
              </button>
              <button 
                className={`filter-btn ${activeFilter === 'Draft' ? 'active' : ''}`}
                onClick={() => setActiveFilter('Draft')}
              >
                <span className="filter-icon">📝</span>
                Draft Jobs
              </button>
              <button 
                className={`filter-btn ${activeFilter === 'Closed' ? 'active' : ''}`}
                onClick={() => setActiveFilter('Closed')}
              >
                <span className="filter-icon">🔒</span>
                Closed Jobs
              </button>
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

          {/* SECTION 5: Job Preview Card */}
          <section className="jd-preview-section">
            <div className="section-header">
              <h2>Job Preview</h2>
            </div>
            <div className="preview-card">
              <div className="preview-header">
                <h3>{selectedJob ? selectedJob.title : sampleJobPreview.title}</h3>
                <span className="preview-badge">Preview</span>
              </div>

              <div className="preview-info">
                <div className="preview-item">
                  <span className="preview-label">Company:</span>
                  <span className="preview-value">{sampleJobPreview.company}</span>
                </div>
                <div className="preview-item">
                  <span className="preview-label">Location:</span>
                  <span className="preview-value">{sampleJobPreview.location}</span>
                </div>
                <div className="preview-item">
                  <span className="preview-label">Employment Type:</span>
                  <span className="preview-value">{sampleJobPreview.employmentType}</span>
                </div>
                <div className="preview-item">
                  <span className="preview-label">Salary:</span>
                  <span className="preview-value">{sampleJobPreview.salary}</span>
                </div>
                <div className="preview-item">
                  <span className="preview-label">Deadline:</span>
                  <span className="preview-value">{sampleJobPreview.deadline}</span>
                </div>
              </div>

              <div className="preview-section">
                <h4>Required Skills</h4>
                <div className="skills-tags">
                  {sampleJobPreview.requiredSkills.map((skill, index) => (
                    <span key={index} className="skill-tag required">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="preview-section">
                <h4>Preferred Skills</h4>
                <div className="skills-tags">
                  {sampleJobPreview.preferredSkills.map((skill, index) => (
                    <span key={index} className="skill-tag preferred">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="preview-section">
                <h4>Responsibilities</h4>
                <ul className="preview-list">
                  {sampleJobPreview.responsibilities.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="preview-section">
                <h4>Qualifications</h4>
                <ul className="preview-list">
                  {sampleJobPreview.qualifications.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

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
