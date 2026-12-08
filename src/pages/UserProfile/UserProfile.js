import { useState } from 'react';
import './UserProfile.css';

function UserProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: 'John Recruiter',
    email: 'john.recruiter@techcorp.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    jobTitle: 'Senior HR Manager',
    department: 'Human Resources',
    bio: 'Experienced HR professional with 10+ years in talent acquisition and recruitment management.',
    company: 'Tech Innovations Inc.',
    companySize: '500-1000',
    industry: 'Technology',
    website: 'www.techinnovations.com',
    linkedin: 'linkedin.com/in/johnrecruiter',
    twitter: 'twitter.com/johnrecruiter',
    github: 'github.com/johnrecruiter'
  });

  const [originalData, setOriginalData] = useState({ ...profileData });

  const activityTimeline = [
    {
      id: 1,
      action: 'Reviewed candidate profile',
      candidate: 'Sarah Mitchell',
      time: '2 hours ago',
      icon: '👤'
    },
    {
      id: 2,
      action: 'Posted new job opening',
      job: 'Senior Full Stack Developer',
      time: '5 hours ago',
      icon: '💼'
    },
    {
      id: 3,
      action: 'Scheduled interview',
      candidate: 'Michael Johnson',
      time: '1 day ago',
      icon: '📅'
    },
    {
      id: 4,
      action: 'Uploaded resume',
      candidate: 'Emma Wilson',
      time: '2 days ago',
      icon: '📄'
    },
    {
      id: 5,
      action: 'Updated job description',
      job: 'Product Manager',
      time: '3 days ago',
      icon: '✏️'
    }
  ];

  const uploadedResumes = [
    { id: 1, name: 'Sarah_Mitchell_Resume.pdf', date: '2024-01-15', size: '2.4 MB' },
    { id: 2, name: 'Michael_Johnson_CV.pdf', date: '2024-01-14', size: '1.8 MB' },
    { id: 3, name: 'Emma_Wilson_Resume.pdf', date: '2024-01-13', size: '2.1 MB' },
    { id: 4, name: 'David_Lee_CV.pdf', date: '2024-01-12', size: '3.2 MB' },
    { id: 5, name: 'Lisa_Chen_Resume.pdf', date: '2024-01-11', size: '1.9 MB' }
  ];

  const recentJobs = [
    { id: 1, title: 'Senior Full Stack Developer', applicants: 45, status: 'Active' },
    { id: 2, title: 'Product Manager', applicants: 32, status: 'Active' },
    { id: 3, title: 'UX Designer', applicants: 28, status: 'Active' },
    { id: 4, title: 'Backend Developer', applicants: 19, status: 'Closed' },
    { id: 5, title: 'Frontend Developer', applicants: 41, status: 'Active' }
  ];

  const accountStats = [
    { label: 'Total Candidates', value: '247', icon: '👥', color: '#667eea' },
    { label: 'Active Jobs', value: '18', icon: '💼', color: '#f093fb' },
    { label: 'Interviews', value: '64', icon: '📅', color: '#4facfe' },
    { label: 'Hired', value: '23', icon: '✅', color: '#43e97b' }
  ];

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleEdit = () => {
    setIsEditing(true);
    setOriginalData({ ...profileData });
  };

  const handleSave = () => {
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  const handleCancel = () => {
    setProfileData({ ...originalData });
    setIsEditing(false);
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
                <span className="photo-initials">JR</span>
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
                />
              ) : (
                <h1 className="profile-name">{profileData.fullName}</h1>
              )}
              
              {isEditing ? (
                <input
                  type="text"
                  className="edit-input"
                  value={profileData.jobTitle}
                  onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                />
              ) : (
                <p className="profile-title">{profileData.jobTitle}</p>
              )}
              
              <p className="profile-location">📍 {profileData.location}</p>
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

        {/* Account Statistics */}
        <div className="stats-grid">
          {accountStats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon" style={{ background: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-content">
                <h3 className="stat-value">{stat.value}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            </div>
          ))}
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
                    />
                  ) : (
                    <span>{profileData.fullName}</span>
                  )}
                </div>
                <div className="detail-item">
                  <label>Email</label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                    />
                  ) : (
                    <span>{profileData.email}</span>
                  )}
                </div>
                <div className="detail-item">
                  <label>Phone</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  ) : (
                    <span>{profileData.phone}</span>
                  )}
                </div>
                <div className="detail-item">
                  <label>Location</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                    />
                  ) : (
                    <span>{profileData.location}</span>
                  )}
                </div>
                <div className="detail-item">
                  <label>Department</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.department}
                      onChange={(e) => handleInputChange('department', e.target.value)}
                    />
                  ) : (
                    <span>{profileData.department}</span>
                  )}
                </div>
                <div className="detail-item full-width">
                  <label>Bio</label>
                  {isEditing ? (
                    <textarea
                      value={profileData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      rows="3"
                    />
                  ) : (
                    <span>{profileData.bio}</span>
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
                    />
                  ) : (
                    <span>{profileData.company}</span>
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
                    <span>{profileData.companySize} employees</span>
                  )}
                </div>
                <div className="detail-item">
                  <label>Industry</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.industry}
                      onChange={(e) => handleInputChange('industry', e.target.value)}
                    />
                  ) : (
                    <span>{profileData.industry}</span>
                  )}
                </div>
                <div className="detail-item">
                  <label>Website</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.website}
                      onChange={(e) => handleInputChange('website', e.target.value)}
                    />
                  ) : (
                    <span className="link-text">{profileData.website}</span>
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
                      />
                    ) : (
                      <span className="link-text">{profileData.linkedin}</span>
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
                      />
                    ) : (
                      <span className="link-text">{profileData.twitter}</span>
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
                      />
                    ) : (
                      <span className="link-text">{profileData.github}</span>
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
                {activityTimeline.map((activity) => (
                  <div key={activity.id} className="timeline-item">
                    <div className="timeline-icon">{activity.icon}</div>
                    <div className="timeline-content">
                      <p className="timeline-action">{activity.action}</p>
                      {activity.candidate && (
                        <p className="timeline-detail">{activity.candidate}</p>
                      )}
                      {activity.job && (
                        <p className="timeline-detail">{activity.job}</p>
                      )}
                      <span className="timeline-time">{activity.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Uploaded Resumes */}
            <div className="profile-card">
              <h2 className="card-title">Uploaded Resumes</h2>
              <div className="resume-list">
                {uploadedResumes.map((resume) => (
                  <div key={resume.id} className="resume-item">
                    <div className="resume-icon">📄</div>
                    <div className="resume-content">
                      <p className="resume-name">{resume.name}</p>
                      <p className="resume-meta">
                        {resume.date} • {resume.size}
                      </p>
                    </div>
                    <button className="btn-resume-action">View</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Jobs */}
            <div className="profile-card">
              <h2 className="card-title">Recent Jobs</h2>
              <div className="job-list">
                {recentJobs.map((job) => (
                  <div key={job.id} className="job-item">
                    <div className="job-info">
                      <h4 className="job-title">{job.title}</h4>
                      <p className="job-applicants">{job.applicants} applicants</p>
                    </div>
                    <span className={`job-status ${job.status.toLowerCase()}`}>
                      {job.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
