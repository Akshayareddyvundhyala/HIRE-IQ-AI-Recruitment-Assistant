import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadResume, analyzeResume, getRecommendedJobs } from '../../../services/resumeService';
import { applyForJob, getApplicationExplanation } from '../../../services/applicationService';
import ExplanationCard from '../../../components/common/ExplanationCard/ExplanationCard';
import './ResumeAnalysis.css';

/**
 * Resume Analysis Page Component
 * Displays detailed AI evaluation of uploaded resume
 */
function ResumeAnalysis() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [notes, setNotes] = useState('');
  
  // Upload states
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [uploadedResumeId, setUploadedResumeId] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  
  // Analysis states
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [analysisError, setAnalysisError] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [showAnalysisResults, setShowAnalysisResults] = useState(false);
  
  // Recommended jobs and application states (loaded only after resume upload)
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(false);
  const [jobsError, setJobsError] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [isApplying, setIsApplying] = useState(false);
  const [applicationError, setApplicationError] = useState('');
  const [applicationSuccess, setApplicationSuccess] = useState('');
  const [applicationResult, setApplicationResult] = useState(null);
  const [applicationExplanation, setApplicationExplanation] = useState(null);
  const [loadingExplanation, setLoadingExplanation] = useState(false);

  /**
   * Load recommended jobs tailored to the uploaded resume's skills and experience
   */
  const loadRecommendedJobs = async (resumeId) => {
    setLoadingJobs(true);
    setJobsError('');
    try {
      const result = await getRecommendedJobs(resumeId);
      setRecommendedJobs(result.data.recommended_jobs || []);
    } catch (error) {
      console.error('Failed to load recommended jobs:', error);
      setRecommendedJobs([]);
      setJobsError(error.message || 'Failed to load recommended jobs');
    } finally {
      setLoadingJobs(false);
    }
  };

  /**
   * Handle job application
   */
  const handleApply = async (job) => {
    if (!uploadedResumeId) {
      setApplicationError('Please upload a resume first before applying');
      return;
    }

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const candidateId = user.id;

    if (!candidateId) {
      setApplicationError('User not authenticated');
      return;
    }

    setIsApplying(true);
    setApplicationError('');
    setApplicationSuccess('');
    setApplicationResult(null);
    setApplicationExplanation(null);

    try {
      const result = await applyForJob(candidateId, uploadedResumeId, job.id);
      setApplicationSuccess(`Application submitted successfully for "${job.title}"!`);
      setApplicationResult(result.data);
      setSelectedJob(job);
      
      // Fetch AI explanation
      if (result.data.applicationId) {
        fetchExplanation(result.data.applicationId);
      }
    } catch (error) {
      console.error('Application error:', error);
      setApplicationError(error.message || 'Application failed. Please try again.');
    } finally {
      setIsApplying(false);
    }
  };

  /**
   * Fetch AI explanation for application
   */
  const fetchExplanation = async (applicationId) => {
    setLoadingExplanation(true);
    try {
      const result = await getApplicationExplanation(applicationId);
      setApplicationExplanation(result.data);
    } catch (error) {
      console.error('Failed to fetch explanation:', error);
      // Don't show error to user, explanation is optional
    } finally {
      setLoadingExplanation(false);
    }
  };

  /**
   * Handle file selection
   */
  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setUploadComplete(false);
      setUploadError('');
      setSuccessMessage('');
    }
  };

  /**
   * Handle file upload
   */
  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);
    setUploadError('');
    setSuccessMessage('');

    try {
      // Progress simulation
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => Math.min(prev + 20, 90));
      }, 200);

      const result = await uploadResume(file);

      clearInterval(progressInterval);
      setUploadProgress(100);
      setUploadedResumeId(result.data.id);
      setSuccessMessage(result.message);
      setIsUploading(false);
      setUploadComplete(true);
      await loadRecommendedJobs(result.data.id);
    } catch (err) {
      console.error('Upload error:', err);
      setUploadError(err.message || 'Upload failed. Please try again.');
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  /**
   * Remove file
   */
  const handleRemoveFile = () => {
    setFile(null);
    setUploadProgress(0);
    setUploadComplete(false);
    setUploadError('');
    setSuccessMessage('');
    setUploadedResumeId(null);
    setRecommendedJobs([]);
    setJobsError('');
    setApplicationError('');
    setApplicationSuccess('');
    setApplicationResult(null);
    setApplicationExplanation(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  /**
   * Handle resume analysis
   */
  const handleAnalyze = async () => {
    if (!uploadedResumeId) {
      setAnalysisError('Please upload a resume first');
      return;
    }

    if (!jobDescription.trim()) {
      setAnalysisError('Please enter a job description');
      return;
    }

    setIsAnalyzing(true);
    setAnalysisError('');
    setAnalysisResult(null);

    try {
      const result = await analyzeResume(uploadedResumeId, jobDescription);
      setAnalysisResult(result.data.analysis);
      setShowAnalysisResults(true);
      console.log('Analysis result:', result.data.analysis);
    } catch (err) {
      console.error('Analysis error:', err);
      setAnalysisError(err.message || 'Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  /**
   * Handle save notes
   */
  const handleSaveNotes = () => {
    console.log('Notes saved:', notes);
    alert('Notes saved successfully!');
  };

  /**
   * Handle clear notes
   */
  const handleClearNotes = () => {
    setNotes('');
  };

  /**
   * Get dashboard route based on user role
   */
  const getDashboardRoute = () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const role = user.role?.toLowerCase();
    
    if (role === 'admin') {
      return '/admin';
    } else if (role === 'recruiter') {
      return '/dashboard';
    } else {
      return '/resume-analysis';
    }
  };

  /**
   * Handle shortlist candidate
   */
  const handleShortlist = () => {
    console.log('Candidate shortlisted');
    alert('Candidate has been shortlisted!');
    navigate('/candidate-ranking');
  };

  /**
   * Handle reject candidate
   */
  const handleReject = () => {
    console.log('Candidate rejected');
    alert('Candidate has been rejected.');
    navigate(getDashboardRoute());
  };

  /**
   * Handle download report
   */
  const handleDownload = () => {
    console.log('Downloading report...');
    alert('Report download started (UI only)');
  };

  /**
   * Navigate back to dashboard or refresh page for candidates
   */
  const handleBackToDashboard = () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const role = user.role?.toLowerCase();
    
    if (role === 'candidate') {
      // For candidates already on their home page, scroll to top and optionally refresh state
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // Optionally refresh the page to reset state
      // window.location.reload();
    } else {
      // For other roles, navigate to their respective dashboard
      navigate(getDashboardRoute());
    }
  };

  return (
    <div className="resume-analysis-page">
      {/* Page Header */}
      <div className="analysis-header">
        <div>
          <p className="analysis-subtitle">
            Get relevant job matches based on your profile.
          </p>
        </div>
      </div>

      {/* Upload Section */}
      <section className="analysis-section">
        <h2 className="section-heading">Upload Your Resume</h2>
        <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          {!file ? (
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />
              <div style={{ textAlign: 'center', padding: '40px 20px', border: '2px dashed #ddd', borderRadius: '8px', cursor: 'pointer' }}
                   onClick={() => fileInputRef.current?.click()}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📄</div>
                <h3 style={{ marginBottom: '8px', color: '#333' }}>Click to Upload Resume</h3>
                <p style={{ color: '#666', fontSize: '14px' }}>PDF, DOC, or DOCX (Max 5MB)</p>
              </div>
            </div>
          ) : (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', background: '#f8f9fa', borderRadius: '8px', marginBottom: '16px' }}>
                <div style={{ fontSize: '32px' }}>📄</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', marginBottom: '4px' }}>{file.name}</div>
                  <div style={{ fontSize: '14px', color: '#666' }}>{(file.size / 1024).toFixed(2)} KB</div>
                </div>
                {uploadComplete && (
                  <div style={{ color: '#28a745', fontWeight: '600' }}>✅ Uploaded</div>
                )}
              </div>

              {isUploading && (
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                    <span>Uploading...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div style={{ height: '8px', background: '#e9ecef', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: '#007bff', width: `${uploadProgress}%`, transition: 'width 0.3s' }}></div>
                  </div>
                </div>
              )}

              {uploadError && (
                <div style={{ padding: '12px', marginBottom: '16px', background: '#f8d7da', border: '1px solid #f5c6cb', borderRadius: '8px', color: '#721c24' }}>
                  ⚠ {uploadError}
                </div>
              )}

              {successMessage && (
                <div style={{ padding: '12px', marginBottom: '16px', background: '#d4edda', border: '1px solid #c3e6cb', borderRadius: '8px', color: '#155724' }}>
                  ✅ {successMessage}
                </div>
              )}

              <div style={{ display: 'flex', gap: '12px' }}>
                {!uploadComplete && !isUploading && (
                  <button onClick={handleUpload} style={{ flex: 1, padding: '12px 24px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>
                    📤 Upload Resume
                  </button>
                )}
                <button onClick={handleRemoveFile} style={{ flex: 1, padding: '12px 24px', background: '#6c757d', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>
                  🗑 Remove File
                </button>
                {uploadComplete && (
                  <button onClick={handleRemoveFile} style={{ flex: 1, padding: '12px 24px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>
                    📄 Upload Another
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Recommended Jobs Section */}
      <section className="analysis-section">
        <h2 className="section-heading">Recommended Jobs for Your Resume</h2>
        <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>

          {applicationError && (
            <div style={{ padding: '12px', marginBottom: '16px', background: '#f8d7da', border: '1px solid #f5c6cb', borderRadius: '8px', color: '#721c24' }}>
              ⚠ {applicationError}
            </div>
          )}

          {applicationSuccess && (
            <div style={{ padding: '12px', marginBottom: '16px', background: '#d4edda', border: '1px solid #c3e6cb', borderRadius: '8px', color: '#155724' }}>
              ✅ {applicationSuccess}
              {applicationResult && (
                <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #c3e6cb' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', fontSize: '14px' }}>
                    <div>
                      <strong>Application ID:</strong> {applicationResult.applicationId}
                    </div>
                    <div>
                      <strong>Match Score:</strong> <span style={{ color: '#007bff', fontWeight: 'bold' }}>{applicationResult.matchScore}%</span>
                    </div>
                    <div>
                      <strong>ATS Score:</strong> <span style={{ color: '#28a745', fontWeight: 'bold' }}>{applicationResult.atsScore}%</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* AI Explanation Card - Shows after successful application */}
          {applicationResult && (
            <>
              {loadingExplanation ? (
                <div style={{ textAlign: 'center', padding: '40px', background: '#fff', borderRadius: '12px', marginBottom: '16px' }}>
                  <div style={{ fontSize: '32px', marginBottom: '16px' }}>⏳</div>
                  <div>Loading AI explanation...</div>
                </div>
              ) : (
                <ExplanationCard explanation={applicationExplanation} />
              )}
            </>
          )}

          {!uploadedResumeId ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#666', background: '#f8fafc', borderRadius: '10px', border: '1px dashed #cbd5e1' }}>
              <div style={{ fontSize: '36px', marginBottom: '12px' }}>🎯</div>
              <div style={{ fontWeight: '600', color: '#334155', marginBottom: '6px' }}>
                Upload your resume to get personalized job recommendations
              </div>
              <div style={{ fontSize: '14px', color: '#64748b' }}>
                Only jobs matching your resume&apos;s skills and experience will be displayed here.
              </div>
            </div>
          ) : loadingJobs ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              <div style={{ fontSize: '32px', marginBottom: '16px' }}>⏳</div>
              <div>Finding jobs matching your resume skills and experience...</div>
            </div>
          ) : jobsError ? (
            <div style={{ padding: '16px', background: '#f8d7da', border: '1px solid #f5c6cb', borderRadius: '8px', color: '#721c24' }}>
              ⚠ {jobsError}
            </div>
          ) : (
            <>
              {recommendedJobs.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                  <div style={{ fontSize: '32px', marginBottom: '16px' }}>📋</div>
                  <div style={{ fontWeight: '600', marginBottom: '6px' }}>
                    No matching jobs found for your resume skills and experience
                  </div>
                  <div style={{ fontSize: '14px', color: '#64748b' }}>
                    Try uploading an updated resume or check back when new matching roles are posted.
                  </div>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
                  {recommendedJobs.map((job) => (
                    <div key={job.id} style={{
                      border: '1px solid #e0e0e0',
                      borderRadius: '12px',
                      padding: '20px',
                      background: '#fafafa',
                      transition: 'all 0.3s',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                      e.currentTarget.style.transform = 'translateY(-4px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = 'none';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}>
                          <div>
                            <h3 style={{ margin: '0 0 4px 0', fontSize: '18px', color: '#333' }}>{job.title}</h3>
                            <div style={{ fontSize: '13px', color: '#666' }}>
                              <strong>Job ID:</strong> {job.id}
                            </div>
                          </div>
                          <span style={{
                            background: job.recommendation_score >= 60 ? '#d1fae5' : '#dbeafe',
                            color: job.recommendation_score >= 60 ? '#065f46' : '#1e40af',
                            padding: '4px 10px',
                            borderRadius: '999px',
                            fontSize: '13px',
                            fontWeight: '700',
                            whiteSpace: 'nowrap'
                          }}>
                            {job.recommendation_score}% Match
                          </span>
                        </div>

                        <div style={{ marginBottom: '12px' }}>
                          <div style={{ fontSize: '14px', color: '#555', marginBottom: '6px' }}>
                            <strong>Experience:</strong> {job.experience || 'Not specified'}
                            {job.experience_match && (
                              <span style={{ marginLeft: '8px', fontSize: '12px', color: '#4f46e5', fontWeight: '600' }}>
                                ({job.experience_match})
                              </span>
                            )}
                          </div>

                          {job.matching_skills && job.matching_skills.length > 0 && (
                            <div style={{ marginBottom: '8px' }}>
                              <div style={{ fontSize: '13px', fontWeight: '600', color: '#065f46', marginBottom: '4px' }}>
                                Matching Skills ({job.matching_skills.length}):
                              </div>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                                {job.matching_skills.map((skill, idx) => (
                                  <span key={idx} style={{
                                    fontSize: '12px',
                                    padding: '2px 8px',
                                    borderRadius: '6px',
                                    background: '#d1fae5',
                                    color: '#065f46',
                                    fontWeight: '500'
                                  }}>
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {job.missing_skills && job.missing_skills.length > 0 && (
                            <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '6px' }}>
                              <strong>Other required skills:</strong> {job.missing_skills.slice(0, 5).join(', ')}
                              {job.missing_skills.length > 5 ? ` +${job.missing_skills.length - 5} more` : ''}
                            </div>
                          )}

                          {job.description && (
                            <div style={{ fontSize: '14px', color: '#555', marginTop: '8px', lineHeight: '1.4' }}>
                              {job.description.substring(0, 100)}{job.description.length > 100 ? '...' : ''}
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => handleApply(job)}
                        disabled={!uploadedResumeId || isApplying}
                        style={{
                          width: '100%',
                          padding: '10px 16px',
                          background: !uploadedResumeId || isApplying ? '#ccc' : '#007bff',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '8px',
                          fontWeight: '600',
                          cursor: !uploadedResumeId || isApplying ? 'not-allowed' : 'pointer',
                          opacity: !uploadedResumeId || isApplying ? 0.6 : 1
                        }}
                      >
                        {isApplying ? '⏳ Applying...' : '📤 Apply Now'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Analysis Section */}
      {uploadComplete && uploadedResumeId && (
        <section className="analysis-section">
          <h2 className="section-heading">Analyze Resume Against Job Description</h2>
          <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#333' }}>
                Job Description / Requirements
              </label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Enter the job title, required skills, experience, and description..."
                rows="6"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  resize: 'vertical'
                }}
              />
              <p style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                Example: "Senior Python Developer with 3+ years experience in FastAPI, PostgreSQL, React, and Machine Learning"
              </p>
            </div>

            {analysisError && (
              <div style={{ padding: '12px', marginBottom: '16px', background: '#f8d7da', border: '1px solid #f5c6cb', borderRadius: '8px', color: '#721c24' }}>
                ⚠ {analysisError}
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !jobDescription.trim()}
              style={{
                width: '100%',
                padding: '14px 24px',
                background: isAnalyzing ? '#6c757d' : '#28a745',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '16px',
                cursor: isAnalyzing || !jobDescription.trim() ? 'not-allowed' : 'pointer',
                opacity: isAnalyzing || !jobDescription.trim() ? 0.6 : 1
              }}
            >
              {isAnalyzing ? '🔄 Analyzing...' : '🤖 Analyze Resume'}
            </button>
          </div>
        </section>
      )}

      {/* Analysis Results */}
      {showAnalysisResults && analysisResult && (
        <>
          <section className="analysis-section">
            <h2 className="section-heading">Analysis Results</h2>
            <div className="score-cards-grid">
              {/* Match Score Card */}
              <div className="score-card">
                <div className="score-icon" style={{ background: '#007bff20' }}>
                  🎯
                </div>
                <h3 className="score-title">Match Score</h3>
                <div className="score-percentage" style={{ color: '#007bff' }}>
                  {analysisResult.match_score}%
                </div>
                <p className="score-description">
                  TF-IDF based similarity between resume and job description
                </p>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${analysisResult.match_score}%`, background: '#007bff' }}
                  ></div>
                </div>
              </div>

              {/* ATS Score Card */}
              <div className="score-card">
                <div className="score-icon" style={{ background: '#28a74520' }}>
                  📊
                </div>
                <h3 className="score-title">ATS Score</h3>
                <div className="score-percentage" style={{ color: '#28a745' }}>
                  {analysisResult.ats_score}%
                </div>
                <p className="score-description">
                  Combined score based on match and skill coverage
                </p>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${analysisResult.ats_score}%`, background: '#28a745' }}
                  ></div>
                </div>
              </div>

              {/* Skills Match Card */}
              <div className="score-card">
                <div className="score-icon" style={{ background: '#ffc10720' }}>
                  ✓
                </div>
                <h3 className="score-title">Skills Match</h3>
                <div className="score-percentage" style={{ color: '#ffc107' }}>
                  {analysisResult.resume_skills.length}
                </div>
                <p className="score-description">
                  Total skills found in your resume
                </p>
              </div>
            </div>
          </section>

          {/* Resume Skills */}
          {analysisResult.resume_skills && analysisResult.resume_skills.length > 0 && (
            <section className="analysis-section">
              <h2 className="section-heading">Your Skills ({analysisResult.resume_skills.length})</h2>
              <div className="skills-container">
                {analysisResult.resume_skills.map((skill, index) => (
                  <span key={index} className="skill-badge skill-advanced">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Required Skills */}
          {analysisResult.required_skills && analysisResult.required_skills.length > 0 && (
            <section className="analysis-section">
              <h2 className="section-heading">Required Skills ({analysisResult.required_skills.length})</h2>
              <div className="skills-container">
                {analysisResult.required_skills.map((skill, index) => (
                  <span key={index} className="skill-badge skill-intermediate">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Missing Skills */}
          {analysisResult.missing_skills && analysisResult.missing_skills.length > 0 && (
            <section className="analysis-section">
              <h2 className="section-heading">Missing Skills ({analysisResult.missing_skills.length})</h2>
              <div className="missing-skills-container">
                {analysisResult.missing_skills.map((skill, index) => (
                  <span key={index} className="missing-skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
              <div style={{ marginTop: '16px', padding: '16px', background: '#fff3cd', border: '1px solid #ffc107', borderRadius: '8px' }}>
                <strong style={{ color: '#856404' }}>💡 Recommendation:</strong>
                <p style={{ color: '#856404', marginTop: '8px', marginBottom: 0 }}>
                  Consider adding these missing skills to your resume or acquiring them through courses and projects to improve your match score.
                </p>
              </div>
            </section>
          )}
        </>
      )}

      {/* Start Over Section */}
      {showAnalysisResults && (
        <section className="analysis-section">
          <div style={{ textAlign: 'center' }}>
            <button
              onClick={() => {
                setShowAnalysisResults(false);
                setAnalysisResult(null);
                setJobDescription('');
                setAnalysisError('');
              }}
              style={{
                padding: '14px 32px',
                background: '#007bff',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '16px',
                cursor: 'pointer'
              }}
            >
              🔄 Analyze Another Job
            </button>
          </div>
        </section>
      )}

      {/* Action Buttons - Always visible */}
      <section className="action-section">
        <div className="action-buttons">
          <button className="btn-action btn-download" onClick={handleDownload}>
            📥 Download Report
          </button>
          <button className="btn-action btn-dashboard" onClick={handleBackToDashboard}>
            ← Back to Dashboard
          </button>
        </div>
      </section>
    </div>
  );
}

export default ResumeAnalysis;
