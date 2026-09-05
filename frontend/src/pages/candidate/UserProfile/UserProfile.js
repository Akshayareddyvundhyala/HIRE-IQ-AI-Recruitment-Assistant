import { useState, useEffect } from 'react';
import './UserProfile.css';

function UserProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    jobTitle: '',
    department: '',
    bio: '',
    company: '',
    companySize: '1-50',
    industry: '',
    website: '',
    linkedin: '',
    twitter: '',
    github: ''
  });

  const [originalData, setOriginalData] = useState({ ...profileData });

  // Load user data from localStorage (from login)
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user) {
      setProfileData(prev => ({
        ...prev,
        fullName: user.name || user.username || '',
        email: user.email || '',
        jobTitle: user.role || ''
      }));
      setOriginalData(prev => ({
        ...prev,
        fullName: user.name || user.username || '',
        email: user.email || '',
        jobTitle: user.role || ''
      }));
    }
  }, []);

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleEdit = () => {
    setIsEditing(true);
    setOriginalData({ ...profileData });
  };

  const handleSave = () => {
    setIsEditing(false);
    // TODO: Integrate with backend API to save profile
    alert('Profile updated successfully!');
  };

  const handleCancel = () => {
    setProfileData({ ...originalData });
    setIsEditing(false);
  };

  // Get initials for avatar
  const getInitials = () => {
    if (!profileData.fullName) return 'U';
    return profileData.fullName
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <div className="user-profile-page">
      <div className="profile-container">
        {/* Profile Header */}
        <div className="profile-header-card">
          <div className="profile-banner"></div>
          <div className="profile-header-content">
            <div className="profile-photo-section">
              <div className="profile-photo-large">
                <span className="photo-initials">{getInitials()}</span>
              </div>
              {isEditing && (
                <button className="btn-change-photo">Change Photo</button>
              )}
            </div>

            <div className="profile-header-info">
              {isEditing ? (
                <input
                  type="text"
                  className="edit-input-large"
                  value={profileData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  placeholder="Full Name"
                />
              ) : (
                <h1 className="profile-name">{profileData.fullName || 'User'}</h1>
              )}
              
              {isEditing ? (
                <input
                  type="text"
                  className="edit-input"
                  value={profileData.jobTitle}
                  onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                  placeholder="Job Title"
                />
              ) : (
                <p className="profile-title">{profileData.jobTitle || 'Role not set'}</p>
              )}
              
              <p className="profile-location">
                📍 {profileData.location || 'Location not set'}
              </p>
            </div>

            <div className="profile-header-actions">
              {!isEditing ? (
                <button className="btn-edit-profile" onClick={handleEdit}>
                  <span className="btn-icon">✏️</span>
                  Edit Profile
                </button>
              ) : (
                <div className="edit-actions">
                  <button className="btn-save" onClick={handleSave}>
                    Save
                  </button>
                  <button className="btn-cancel" onClick={handleCancel}>
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="profile-content-grid">
          {/* Left Column */}
          <div className="profile-left-column">
            {/* Personal Details */}
            <div className="profile-card">
              <h2 className="card-title">Personal Details</h2>
              <div className="detail-list">
                <div className="detail-item">
                  <label>Full Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      placeholder="Enter your full name"
                    />
                  ) : (
                    <span>{profileData.fullName || 'Not set'}</span>
                  )}
                </div>
                <div className="detail-item">
                  <label>Email</label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email"
                    />
                  ) : (
                    <span>{profileData.email || 'Not set'}</span>
                  )}
                </div>
                <div className="detail-item">
                  <label>Phone</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="Enter your phone number"
                    />
                  ) : (
                    <span>{profileData.phone || 'Not set'}</span>
                  )}
                </div>
                <div className="detail-item">
                  <label>Location</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      placeholder="City, State"
                    />
                  ) : (
                    <span>{profileData.location || 'Not set'}</span>
                  )}
                </div>
                <div className="detail-item">
                  <label>Department</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.department}
                      onChange={(e) => handleInputChange('department', e.target.value)}
                      placeholder="Department"
                    />
                  ) : (
                    <span>{profileData.department || 'Not set'}</span>
                  )}
                </div>
                <div className="detail-item full-width">
                  <label>Bio</label>
                  {isEditing ? (
                    <textarea
                      value={profileData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      rows="3"
                      placeholder="Tell us about yourself"
                    />
                  ) : (
                    <span>{profileData.bio || 'No bio added yet'}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Company Details */}
            <div className="profile-card">
              <h2 className="card-title">Company Details</h2>
              <div className="detail-list">
                <div className="detail-item">
                  <label>Company Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      placeholder="Company name"
                    />
                  ) : (
                    <span>{profileData.company || 'Not set'}</span>
                  )}
                </div>
                <div className="detail-item">
                  <label>Company Size</label>
                  {isEditing ? (
                    <select
                      value={profileData.companySize}
                      onChange={(e) => handleInputChange('companySize', e.target.value)}
                    >
                      <option value="1-50">1-50</option>
                      <option value="51-200">51-200</option>
                      <option value="201-500">201-500</option>
                      <option value="500-1000">500-1000</option>
                      <option value="1000+">1000+</option>
                    </select>
                  ) : (
                    <span>{profileData.companySize ? `${profileData.companySize} employees` : 'Not set'}</span>
                  )}
                </div>
                <div className="detail-item">
                  <label>Industry</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.industry}
                      onChange={(e) => handleInputChange('industry', e.target.value)}
                      placeholder="Industry"
                    />
                  ) : (
                    <span>{profileData.industry || 'Not set'}</span>
                  )}
                </div>
                <div className="detail-item">
                  <label>Website</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.website}
                      onChange={(e) => handleInputChange('website', e.target.value)}
                      placeholder="www.company.com"
                    />
                  ) : (
                    <span className="link-text">{profileData.website || 'Not set'}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="profile-card">
              <h2 className="card-title">Social Links</h2>
              <div className="social-list">
                <div className="social-item">
                  <span className="social-icon">💼</span>
                  <div className="social-content">
                    <label>LinkedIn</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={profileData.linkedin}
                        onChange={(e) => handleInputChange('linkedin', e.target.value)}
                        placeholder="linkedin.com/in/username"
                      />
                    ) : (
                      <span className="link-text">{profileData.linkedin || 'Not set'}</span>
                    )}
                  </div>
                </div>
                <div className="social-item">
                  <span className="social-icon">🐦</span>
                  <div className="social-content">
                    <label>Twitter</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={profileData.twitter}
                        onChange={(e) => handleInputChange('twitter', e.target.value)}
                        placeholder="twitter.com/username"
                      />
                    ) : (
                      <span className="link-text">{profileData.twitter || 'Not set'}</span>
                    )}
                  </div>
                </div>
                <div className="social-item">
                  <span className="social-icon">💻</span>
                  <div className="social-content">
                    <label>GitHub</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={profileData.github}
                        onChange={(e) => handleInputChange('github', e.target.value)}
                        placeholder="github.com/username"
                      />
                    ) : (
                      <span className="link-text">{profileData.github || 'Not set'}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="profile-right-column">
            {/* Activity Timeline */}
            <div className="profile-card">
              <h2 className="card-title">Recent Activity</h2>
              <div className="timeline">
                <div className="empty-state-small">
                  <p style={{ color: '#6B7280', textAlign: 'center', padding: '40px 20px' }}>
                    No recent activity to display
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
