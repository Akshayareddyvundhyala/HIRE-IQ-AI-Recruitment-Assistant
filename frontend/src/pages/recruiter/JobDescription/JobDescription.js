import React, { useState } from 'react';
import RecruiterLayout from '../../../components/RecruiterLayout/RecruiterLayout';
import { createJob } from '../../../services/jobService';
import './JobDescription.css';

/**
 * Job Description Page Component
 * Dedicated to creating and publishing new job descriptions for AI resume matching
 */
function JobDescription() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  // API states for job creation
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState('');
  const [createSuccess, setCreateSuccess] = useState('');
  const [createdJobId, setCreatedJobId] = useState(null);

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveDraft = (e) => {
    e.preventDefault();
    alert('Job saved as draft! (Draft feature not yet implemented in backend)');
  };

  const handlePublishJob = async (e) => {
    e.preventDefault();
    setCreateError('');
    setCreateSuccess('');

    if (!formData.jobTitle || !formData.requiredSkills || !formData.experienceRequired || !formData.jobDescription) {
      setCreateError('Please fill in all required fields (Job Title, Required Skills, Experience, Description)');
      return;
    }

    setIsCreating(true);

    try {
      const result = await createJob(formData);
      setCreatedJobId(result.data.id);
      setCreateSuccess(`Job "${formData.jobTitle}" published successfully! Job ID: ${result.data.id}`);

      setTimeout(() => {
        handleResetForm();
        setCreateSuccess('');
        setCreatedJobId(null);
      }, 4000);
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

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile({
        name: file.name,
        size: (file.size / 1024).toFixed(2) + ' KB',
        type: file.type
      });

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

  return (
    <RecruiterLayout>
      {/* Page Header */}
      <div className="jd-header">
        <div>
          <h1>Create Job Description</h1>
          <p className="jd-subtitle">Create and publish new job descriptions for AI resume matching</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%' }}>
        {/* Create New Job Description Form */}
        <section className="jd-form-section">
          <div className="section-header">
            <h2>Create New Job Description</h2>
          </div>
          <form className="jd-form">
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

        {/* Upload Job Description */}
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
      </div>
    </RecruiterLayout>
  );
}

export default JobDescription;
