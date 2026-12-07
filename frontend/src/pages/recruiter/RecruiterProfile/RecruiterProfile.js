import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './RecruiterProfile.css';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

/**
 * Recruiter My Profile Page
 * Shows and updates the logged-in recruiter's personal & organization profile details
 */
function RecruiterProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [saveError, setSaveError] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    organizationEmail: '',
    phone: '',
    companyName: '',
    location: ''
  });

  useEffect(() => {
    loadUserData();
  }, []);

  const applyUserToState = (userData) => {
    setUser(userData);
    setFormData({
      fullName: userData.name || '',
      email: userData.email || '',
      organizationEmail: userData.organization_email || userData.organizationEmail || '',
      phone: userData.phone || '',
      companyName: userData.company_name || userData.companyName || '',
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

  const getInitials = () => {
    if (!formData.fullName) return user?.name?.charAt(0).toUpperCase() || 'R';
    return formData.fullName
      .split(/\s+/)
      .filter(Boolean)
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
        organization_email: formData.organizationEmail,
        phone: formData.phone,
        company_name: formData.companyName,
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
            organization_email: formData.organizationEmail,
            phone: formData.phone,
            company_name: formData.companyName,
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

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/dashboard');
    }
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
        <div style={{ marginBottom: '1rem' }}>
          <button
            type="button"
            onClick={handleBack}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.55rem 1.1rem',
              background: '#FFFFFF',
              color: '#4338CA',
              border: '1px solid #C7D2FE',
              borderRadius: '10px',
              fontSize: '0.95rem',
              fontWeight: '600',
              cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(79, 70, 229, 0.08)'
            }}
          >
            ← Back
          </button>
        </div>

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
                <span className="role-icon">💼</span>
                Recruiter{formData.companyName ? ` • ${formData.companyName}` : ''}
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
          <div style={{
            padding: '12px 16px',
            marginBottom: '1.25rem',
            background: '#d1fae5',
            border: '1px solid #6ee7b7',
            borderRadius: '10px',
            color: '#065f46',
            fontWeight: '600'
          }}>
            ✅ {saveMessage}
          </div>
        )}

        {saveError && (
          <div style={{
            padding: '12px 16px',
            marginBottom: '1.25rem',
            background: '#fee2e2',
            border: '1px solid #fca5a5',
            borderRadius: '10px',
            color: '#991b1b',
            fontWeight: '600'
          }}>
            ⚠ {saveError}
          </div>
        )}

        {/* Profile Content */}
        <div className="recruiter-profile-content">
          {/* Personal & Organization Information */}
          <section className="profile-section">
            <div className="section-header">
              <div className="section-icon">👤</div>
              <h2 className="section-title">Personal & Organization Information</h2>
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
                  <label className="info-label">Organization Email</label>
                  {isEditing ? (
                    <input
                      type="email"
                      className="info-input"
                      value={formData.organizationEmail}
                      onChange={(e) => handleChange('organizationEmail', e.target.value)}
                      placeholder="e.g., hr@company.com"
                    />
                  ) : (
                    <p className="info-value">{formData.organizationEmail || 'Not provided'}</p>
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
                  <label className="info-label">Company Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      className="info-input"
                      value={formData.companyName}
                      onChange={(e) => handleChange('companyName', e.target.value)}
                      placeholder="Enter your company name"
                    />
                  ) : (
                    <p className="info-value">{formData.companyName || 'Not provided'}</p>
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
        </div>
      </div>
    </div>
  );
}

export default RecruiterProfile;
