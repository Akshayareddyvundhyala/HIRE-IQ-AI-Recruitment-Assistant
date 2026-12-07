import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './MyProfile.css';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

/**
 * Candidate My Profile Page
 * Shows the logged-in candidate's own profile information
 * NOT for recruiter viewing applicants
 */
function MyProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [saveError, setSaveError] = useState('');
  const [resumes, setResumes] = useState([]);
  const [applications, setApplications] = useState([]);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: ''
  });

  // Load user data on mount
  useEffect(() => {
    loadUserData();
    loadResumes();
    loadApplications();
  }, []);

  const applyUserToState = (userData) => {
    setUser(userData);
    setFormData({
      fullName: userData.name || '',
      email: userData.email || '',
      phone: userData.phone || '',
      location: userData.location || ''
    });
  };

  const loadUserData = async () => {
    try {
      const localUser = JSON.parse(localStorage.getItem('user') || '{}');
      if (localUser && localUser.email) {
        applyUserToState(localUser);
      }

      const token = localStorage.getItem('authToken') || localStorage.getItem('token');
      if (token) {
        const response = await fetch(`${API_BASE_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.ok) {
          const freshUser = await response.json();
          localStorage.setItem('user', JSON.stringify(freshUser));
          applyUserToState(freshUser);
        }
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadResumes = async () => {
    // TODO: Fetch user's resumes from backend if API exists
    // For now, check for uploaded resume info
    try {
      const uploadedResume = localStorage.getItem('uploadedResume');
      if (uploadedResume) {
        const resumeData = JSON.parse(uploadedResume);
        setResumes([resumeData]);
      }
    } catch (error) {
      console.error('Error loading resumes:', error);
    }
  };

  const loadApplications = async () => {
    // TODO: Fetch user's applications from backend if API exists
    // For now, leave empty - no fake data
    setApplications([]);
  };

  const getInitials = () => {
    if (!formData.fullName) return user?.name?.charAt(0).toUpperCase() || 'C';
    return formData.fullName
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const handleEdit = () => {
    setSaveMessage('');
    setSaveError('');
    setIsEditing(true);
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveMessage('');
    setSaveError('');

    try {
      const token = localStorage.getItem('authToken') || localStorage.getItem('token');
      let updatedUser = {
        ...user,
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        location: formData.location
      };

      if (token) {
        const response = await fetch(`${API_BASE_URL}/auth/profile`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            name: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            location: formData.location
          })
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(data.detail || 'Failed to update profile');
        }
        updatedUser = data;
      }

      localStorage.setItem('user', JSON.stringify(updatedUser));
      applyUserToState(updatedUser);
      setIsEditing(false);
      setSaveMessage('Profile updated successfully!');
      setTimeout(() => setSaveMessage(''), 4000);
    } catch (error) {
      console.error('Error saving profile:', error);
      setSaveError(error.message || 'Error saving profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setSaveError('');
    loadUserData();
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleViewResume = (resume) => {
    // Navigate to resume analysis or download
    navigate('/resume-analysis');
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/resume-analysis');
    }
  };

  if (loading) {
    return (
      <div className="my-profile-page">
        <div className="loading-container">
          <div className="loader"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="my-profile-page">
      <div className="my-profile-container">
        <button type="button" className="btn-back-profile" onClick={handleBack}>
          ← Back
        </button>

        {/* Profile Header */}
        <div className="my-profile-header">
          <div className="profile-header-gradient"></div>
          <div className="profile-header-content">
            <div className="profile-avatar-section">
              <div className="profile-avatar-large">
                {getInitials()}
              </div>
            </div>
            
            <div className="profile-info-section">
              <h1 className="profile-name">{formData.fullName || 'Candidate'}</h1>
              <p className="profile-email">{formData.email}</p>
              <div className="profile-role-badge">
                <span className="role-icon">👤</span>
                Candidate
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
                  <button className="btn-save" onClick={handleSave} disabled={saving}>
                    <span className="btn-icon">✓</span>
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button className="btn-cancel" onClick={handleCancel} disabled={saving}>
                    <span className="btn-icon">✕</span>
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {saveMessage && (
          <div className="profile-save-message" role="status">
            ✅ {saveMessage}
          </div>
        )}

        {saveError && (
          <div className="profile-save-error" role="alert">
            ⚠ {saveError}
          </div>
        )}

        {/* Profile Content */}
        <div className="my-profile-content">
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

                <div className="info-item">
                  <label className="info-label">Phone Number</label>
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
              </div>
            </div>
          </section>

          {/* Resume Section */}
          <section className="profile-section">
            <div className="section-header">
              <div className="section-icon">📄</div>
              <h2 className="section-title">Resume</h2>
            </div>
            <div className="section-content">
              {resumes.length > 0 ? (
                <div className="resume-list">
                  {resumes.map((resume, index) => (
                    <div key={index} className="resume-card">
                      <div className="resume-icon-large">📄</div>
                      <div className="resume-info">
                        <h3 className="resume-filename">{resume.filename || 'Resume.pdf'}</h3>
                        <p className="resume-meta">
                          {resume.upload_date && (
                            <span>Uploaded: {new Date(resume.upload_date).toLocaleDateString()}</span>
                          )}
                        </p>
                        {resume.status && (
                          <span className={`resume-status status-${resume.status}`}>
                            {resume.status}
                          </span>
                        )}
                      </div>
                      <div className="resume-actions">
                        <button 
                          className="btn-view-resume"
                          onClick={() => handleViewResume(resume)}
                        >
                          <span className="btn-icon">👁️</span>
                          View
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">📄</div>
                  <p className="empty-text">No resume uploaded yet</p>
                  <button 
                    className="btn-upload-resume"
                    onClick={() => navigate('/resume-analysis')}
                  >
                    <span className="btn-icon">📤</span>
                    Upload Resume
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Recent Applications */}
          {applications.length > 0 && (
            <section className="profile-section">
              <div className="section-header">
                <div className="section-icon">💼</div>
                <h2 className="section-title">Recent Applications</h2>
              </div>
              <div className="section-content">
                <div className="applications-list">
                  {applications.slice(0, 5).map((app, index) => (
                    <div key={index} className="application-card">
                      <div className="application-info">
                        <h3 className="application-job-title">{app.job_title}</h3>
                        <div className="application-scores">
                          {app.match_score && (
                            <span className="score-badge match">
                              Match: {app.match_score}%
                            </span>
                          )}
                          {app.ats_score && (
                            <span className="score-badge ats">
                              ATS: {app.ats_score}%
                            </span>
                          )}
                        </div>
                      </div>
                      <span className={`application-status status-${app.status}`}>
                        {app.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyProfile;
