import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './RecruiterProfile.css';

/**
 * Recruiter My Profile Page
 * Shows the logged-in recruiter's own profile information
 * NOT for viewing candidates
 */
function RecruiterProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState({
    jobsCreated: 0,
    totalApplicants: 0,
    shortlisted: 0,
    rejected: 0
  });
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: ''
  });

  // Load user data on mount
  useEffect(() => {
    loadUserData();
    loadJobs();
    loadStats();
  }, []);

  const loadUserData = () => {
    try {
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      if (userData && userData.email) {
        setUser(userData);
        setFormData({
          fullName: userData.name || '',
          email: userData.email || '',
          phone: userData.phone || '',
          location: userData.location || ''
        });
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadJobs = async () => {
    // TODO: Fetch recruiter's jobs from backend if API exists
    // For now, leave empty - no fake data
    setJobs([]);
  };

  const loadStats = async () => {
    // TODO: Fetch recruiter's statistics from backend if API exists
    // For now, use default zeros - no fake data
    setStats({
      jobsCreated: 0,
      totalApplicants: 0,
      shortlisted: 0,
      rejected: 0
    });
  };

  const getInitials = () => {
    if (!formData.fullName) return user?.name?.charAt(0).toUpperCase() || 'R';
    return formData.fullName
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    // TODO: Call backend API to update user profile if endpoint exists
    try {
      // Update localStorage
      const updatedUser = {
        ...user,
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        location: formData.location
      };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Error saving profile. Please try again.');
    }
  };

  const handleCancel = () => {
    // Reload original data
    loadUserData();
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleViewJob = (job) => {
    // Navigate to job details or candidate ranking
    navigate('/candidate-ranking');
  };

  if (loading) {
    return (
      <div className="recruiter-profile-page">
        <div className="loading-container">
          <div className="loader"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="recruiter-profile-page">
      <div className="recruiter-profile-container">
        {/* Profile Header */}
        <div className="recruiter-profile-header">
          <div className="profile-header-gradient"></div>
          <div className="profile-header-content">
            <div className="profile-avatar-section">
              <div className="profile-avatar-large">
                {getInitials()}
              </div>
            </div>
            
            <div className="profile-info-section">
              <h1 className="profile-name">{formData.fullName || 'Recruiter'}</h1>
              <p className="profile-email">{formData.email}</p>
              <div className="profile-role-badge">
                <span className="role-icon">🔍</span>
                Recruiter
              </div>
            </div>

            <div className="profile-actions">
              {!isEditing ? (
                <button className="btn-edit-profile" onClick={handleEdit}>
                  <span className="btn-icon">✏️</span>
                  Edit Profile
                </button>
              ) : (
                <div className="edit-buttons">
                  <button className="btn-save" onClick={handleSave}>
                    <span className="btn-icon">✓</span>
                    Save Changes
                  </button>
                  <button className="btn-cancel" onClick={handleCancel}>
                    <span className="btn-icon">✕</span>
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="recruiter-profile-content">
          {/* Personal Information */}
          <section className="profile-section">
            <div className="section-header">
              <div className="section-icon">👤</div>
              <h2 className="section-title">Personal Information</h2>
            </div>
            <div className="section-content">
              <div className="info-grid">
                <div className="info-item">
                  <label className="info-label">Full Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      className="info-input"
                      value={formData.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Enter your full name"
                    />
                  ) : (
                    <p className="info-value">{formData.fullName || 'Not provided'}</p>
                  )}
                </div>

                <div className="info-item">
                  <label className="info-label">Email</label>
                  {isEditing ? (
                    <input
                      type="email"
                      className="info-input"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="Enter your email"
                    />
                  ) : (
                    <p className="info-value">{formData.email || 'Not provided'}</p>
                  )}
                </div>

                {(formData.phone || isEditing) && (
                  <div className="info-item">
                    <label className="info-label">Phone</label>
                    {isEditing ? (
                      <input
                        type="tel"
                        className="info-input"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="Enter your phone number"
                      />
                    ) : (
                      <p className="info-value">{formData.phone || 'Not provided'}</p>
                    )}
                  </div>
                )}

                {(formData.location || isEditing) && (
                  <div className="info-item">
                    <label className="info-label">Location</label>
                    {isEditing ? (
                      <input
                        type="text"
                        className="info-input"
                        value={formData.location}
                        onChange={(e) => handleChange('location', e.target.value)}
                        placeholder="City, State"
                      />
                    ) : (
                      <p className="info-value">{formData.location || 'Not provided'}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Recruiter Summary */}
          <section className="profile-section">
            <div className="section-header">
              <div className="section-icon">📊</div>
              <h2 className="section-title">Recruitment Summary</h2>
            </div>
            <div className="section-content">
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon jobs">💼</div>
                  <div className="stat-content">
                    <p className="stat-value">{stats.jobsCreated}</p>
                    <p className="stat-label">Jobs Created</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon applicants">👥</div>
                  <div className="stat-content">
                    <p className="stat-value">{stats.totalApplicants}</p>
                    <p className="stat-label">Total Applicants</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon shortlisted">✅</div>
                  <div className="stat-content">
                    <p className="stat-value">{stats.shortlisted}</p>
                    <p className="stat-label">Shortlisted</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon rejected">❌</div>
                  <div className="stat-content">
                    <p className="stat-value">{stats.rejected}</p>
                    <p className="stat-label">Rejected</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Recent Jobs */}
          <section className="profile-section">
            <div className="section-header">
              <div className="section-icon">💼</div>
              <h2 className="section-title">Recent Jobs</h2>
            </div>
            <div className="section-content">
              {jobs.length > 0 ? (
                <div className="jobs-list">
                  {jobs.slice(0, 5).map((job, index) => (
                    <div key={index} className="job-card">
                      <div className="job-info">
                        <h3 className="job-title">{job.title}</h3>
                        {job.skills && (
                          <p className="job-skills">Required: {job.skills}</p>
                        )}
                        {job.experience && (
                          <p className="job-experience">Experience: {job.experience}</p>
                        )}
                        {job.total_applications !== undefined && (
                          <p className="job-applicants">
                            {job.total_applications} applicant{job.total_applications !== 1 ? 's' : ''}
                          </p>
                        )}
                      </div>
                      <button 
                        className="btn-view-job"
                        onClick={() => handleViewJob(job)}
                      >
                        <span className="btn-icon">👁️</span>
                        View
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">💼</div>
                  <p className="empty-text">No jobs created yet</p>
                  <button 
                    className="btn-create-job"
                    onClick={() => navigate('/job-description')}
                  >
                    <span className="btn-icon">➕</span>
                    Create Job
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default RecruiterProfile;
