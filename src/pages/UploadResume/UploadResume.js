import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './UploadResume.css';
import { recentUploads, uploadTips, dummyResumeData } from '../../data/uploadResumeData';

/**
 * Upload Resume Page Component
 * Allows recruiters to upload candidate resumes with drag-and-drop
 */
function UploadResume() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [error, setError] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  /**
   * Validate file type and size
   */
  const validateFile = (file) => {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!allowedTypes.includes(file.type)) {
      setError('Invalid file type. Please upload PDF, DOC, or DOCX files only.');
      return false;
    }

    if (file.size > maxSize) {
      setError('File size exceeds 5MB. Please upload a smaller file.');
      return false;
    }

    setError('');
    return true;
  };

  /**
   * Handle file selection
   */
  const handleFileSelect = (selectedFile) => {
    if (validateFile(selectedFile)) {
      setFile(selectedFile);
      setUploadComplete(false);
      setShowPreview(false);
    }
  };

  /**
   * Handle drag events
   */
  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  };

  /**
   * Handle file input change
   */
  const handleFileInputChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      handleFileSelect(selectedFile);
    }
  };

  /**
   * Trigger file input click
   */
  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  /**
   * Simulate file upload with progress
   */
  const handleUpload = () => {
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setUploadComplete(true);
          setShowPreview(true);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  /**
   * Remove selected file
   */
  const handleRemoveFile = () => {
    setFile(null);
    setUploadProgress(0);
    setUploadComplete(false);
    setShowPreview(false);
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  /**
   * Navigate to Resume Analysis
   */
  const handleAnalyzeResume = () => {
    navigate('/resume-analysis');
  };

  /**
   * Get file size in readable format
   */
  const getFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  /**
   * Get status badge class
   */
  const getStatusClass = (status) => {
    return status === 'Analyzed' ? 'status-success' : 'status-warning';
  };

  return (
    <div className="upload-resume-page">
      {/* Page Header */}
      <div className="upload-header">
        <div>
          <h1 className="upload-title">Upload Resume</h1>
          <p className="upload-subtitle">
            Upload candidate resumes in PDF or DOCX format for AI analysis
          </p>
        </div>
      </div>

      <div className="upload-content">
        <div className="upload-main">
          {/* Upload Card */}
          <section className="upload-card">
            <h2 className="card-heading">Upload Resume File</h2>
            
            {!file ? (
              /* Drag & Drop Area */
              <div
                className={`upload-dropzone ${isDragging ? 'dragging' : ''}`}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={handleBrowseClick}
              >
                <div className="dropzone-icon">📄</div>
                <h3 className="dropzone-title">Drag & Drop your resume here</h3>
                <p className="dropzone-or">OR</p>
                <button className="btn-browse" type="button">
                  Click to Browse
                </button>
                <p className="dropzone-info">
                  Supported formats: PDF, DOC, DOCX • Maximum file size: 5 MB
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileInputChange}
                  style={{ display: 'none' }}
                />
              </div>
            ) : (
              /* File Selected */
              <div className="file-selected">
                <div className="file-info-card">
                  <div className="file-icon">
                    {file.type === 'application/pdf' ? '📄' : '📝'}
                  </div>
                  <div className="file-details">
                    <h3 className="file-name">{file.name}</h3>
                    <p className="file-size">{getFileSize(file.size)}</p>
                    <p className="file-upload-time">
                      {uploadComplete ? 'Uploaded' : 'Ready to upload'}
                    </p>
                  </div>
                  {uploadComplete && (
                    <div className="file-status">
                      <span className="status-icon">✅</span>
                      <span className="status-text">Upload Successful</span>
                    </div>
                  )}
                </div>

                {/* Upload Progress */}
                {isUploading && (
                  <div className="upload-progress-section">
                    <div className="progress-info">
                      <span>Uploading...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="upload-progress-bar">
                      <div
                        className="upload-progress-fill"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="file-actions">
                  {!uploadComplete && !isUploading && (
                    <button className="btn-upload" onClick={handleUpload}>
                      📤 Upload File
                    </button>
                  )}
                  <button className="btn-remove" onClick={handleRemoveFile}>
                    🗑 Remove File
                  </button>
                  {uploadComplete && (
                    <>
                      <button className="btn-upload-another" onClick={handleRemoveFile}>
                        📄 Upload Another File
                      </button>
                      <button className="btn-analyze" onClick={handleAnalyzeResume}>
                        🤖 Analyze Resume
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="error-message">
                <span className="error-icon">⚠</span>
                <span>{error}</span>
              </div>
            )}
          </section>

          {/* Resume Preview Card */}
          {showPreview && (
            <section className="preview-card">
              <h2 className="card-heading">Resume Preview</h2>
              <div className="preview-content">
                <div className="preview-grid">
                  <div className="preview-item">
                    <span className="preview-label">Candidate Name</span>
                    <span className="preview-value">{dummyResumeData.candidateName}</span>
                  </div>
                  <div className="preview-item">
                    <span className="preview-label">Email</span>
                    <span className="preview-value">{dummyResumeData.email}</span>
                  </div>
                  <div className="preview-item">
                    <span className="preview-label">Phone</span>
                    <span className="preview-value">{dummyResumeData.phone}</span>
                  </div>
                  <div className="preview-item">
                    <span className="preview-label">Experience</span>
                    <span className="preview-value">{dummyResumeData.experience}</span>
                  </div>
                  <div className="preview-item">
                    <span className="preview-label">Education</span>
                    <span className="preview-value">{dummyResumeData.education}</span>
                  </div>
                  <div className="preview-item">
                    <span className="preview-label">Resume Status</span>
                    <span className="status-badge status-success">
                      {dummyResumeData.resumeStatus}
                    </span>
                  </div>
                </div>
                <div className="preview-skills">
                  <span className="preview-label">Skills</span>
                  <div className="skills-tags">
                    {dummyResumeData.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Recent Uploads Table */}
          <section className="recent-uploads-card">
            <h2 className="card-heading">Recent Uploads</h2>
            <div className="table-wrapper">
              <table className="uploads-table">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Role</th>
                    <th>Upload Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUploads.map((upload) => (
                    <tr key={upload.id}>
                      <td className="candidate-name">{upload.candidate}</td>
                      <td>{upload.role}</td>
                      <td>{upload.uploadDate}</td>
                      <td>
                        <span className={`status-badge ${getStatusClass(upload.status)}`}>
                          {upload.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn-view" onClick={handleAnalyzeResume}>
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Tips Sidebar */}
        <aside className="upload-sidebar">
          <div className="tips-card">
            <h3 className="tips-heading">📋 Resume Upload Tips</h3>
            <ul className="tips-list">
              {uploadTips.map((tip, index) => (
                <li key={index} className="tip-item">
                  <span className="tip-icon">{tip.icon}</span>
                  <span className="tip-text">{tip.tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default UploadResume;
