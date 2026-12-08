import { useState } from 'react';
import './Settings.css';

function Settings() {
  const [profileSettings, setProfileSettings] = useState({
    fullName: 'John Recruiter',
    email: 'john.recruiter@company.com',
    phone: '+1 (555) 123-4567',
    department: 'Human Resources'
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    newApplications: true,
    candidateUpdates: true,
    weeklyReports: false
  });

  const [emailPreferences, setEmailPreferences] = useState({
    interviewReminders: true,
    systemAlerts: true,
    marketingEmails: false
  });

  const [theme, setTheme] = useState('light');

  const [privacy, setPrivacy] = useState({
    profileVisibility: 'team',
    showEmail: true
  });

  const handleProfileChange = (field, value) => {
    setProfileSettings(prev => ({ ...prev, [field]: value }));
  };

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationToggle = (field) => {
    setNotifications(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleEmailToggle = (field) => {
    setEmailPreferences(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handlePrivacyChange = (field, value) => {
    setPrivacy(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveChanges = () => {
    alert('Settings saved successfully!');
  };

  const handleCancel = () => {
    alert('Changes cancelled');
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    alert('Password changed successfully!');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This cannot be undone.')) {
      alert('Account deletion initiated');
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-container">
        <h1 className="settings-title">Settings</h1>
        
        {/* Profile Settings */}
        <section className="settings-card">
          <h2 className="card-title">Profile Settings</h2>
          <div className="form-row">
            <div className="form-field">
              <label>Full Name</label>
              <input
                type="text"
                value={profileSettings.fullName}
                onChange={(e) => handleProfileChange('fullName', e.target.value)}
              />
            </div>
            <div className="form-field">
              <label>Email</label>
              <input
                type="email"
                value={profileSettings.email}
                onChange={(e) => handleProfileChange('email', e.target.value)}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label>Phone</label>
              <input
                type="tel"
                value={profileSettings.phone}
                onChange={(e) => handleProfileChange('phone', e.target.value)}
              />
            </div>
            <div className="form-field">
              <label>Department</label>
              <input
                type="text"
                value={profileSettings.department}
                onChange={(e) => handleProfileChange('department', e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* Change Password */}
        <section className="settings-card">
          <h2 className="card-title">Change Password</h2>
          <form onSubmit={handleChangePassword}>
            <div className="form-field">
              <label>Current Password</label>
              <input
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
                placeholder="Enter current password"
              />
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>New Password</label>
                <input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                  placeholder="Enter new password"
                />
              </div>
              <div className="form-field">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                  placeholder="Confirm new password"
                />
              </div>
            </div>
            <button type="submit" className="btn-change-password">
              Update Password
            </button>
          </form>
        </section>

        {/* Notification Settings */}
        <section className="settings-card">
          <h2 className="card-title">Notification Settings</h2>
          <div className="toggle-list">
            <div className="toggle-row">
              <div className="toggle-label-group">
                <span className="toggle-label">Email Notifications</span>
                <span className="toggle-desc">Receive notifications via email</span>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={notifications.emailNotifications}
                  onChange={() => handleNotificationToggle('emailNotifications')}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="toggle-row">
              <div className="toggle-label-group">
                <span className="toggle-label">New Applications</span>
                <span className="toggle-desc">Alert when new candidates apply</span>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={notifications.newApplications}
                  onChange={() => handleNotificationToggle('newApplications')}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="toggle-row">
              <div className="toggle-label-group">
                <span className="toggle-label">Candidate Updates</span>
                <span className="toggle-desc">Notify about status changes</span>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={notifications.candidateUpdates}
                  onChange={() => handleNotificationToggle('candidateUpdates')}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="toggle-row">
              <div className="toggle-label-group">
                <span className="toggle-label">Weekly Reports</span>
                <span className="toggle-desc">Receive weekly summary</span>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={notifications.weeklyReports}
                  onChange={() => handleNotificationToggle('weeklyReports')}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </section>

        {/* Email Preferences */}
        <section className="settings-card">
          <h2 className="card-title">Email Preferences</h2>
          <div className="toggle-list">
            <div className="toggle-row">
              <div className="toggle-label-group">
                <span className="toggle-label">Interview Reminders</span>
                <span className="toggle-desc">Reminders for upcoming interviews</span>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={emailPreferences.interviewReminders}
                  onChange={() => handleEmailToggle('interviewReminders')}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="toggle-row">
              <div className="toggle-label-group">
                <span className="toggle-label">System Alerts</span>
                <span className="toggle-desc">Important system notifications</span>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={emailPreferences.systemAlerts}
                  onChange={() => handleEmailToggle('systemAlerts')}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="toggle-row">
              <div className="toggle-label-group">
                <span className="toggle-label">Marketing Emails</span>
                <span className="toggle-desc">Tips and product updates</span>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={emailPreferences.marketingEmails}
                  onChange={() => handleEmailToggle('marketingEmails')}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </section>

        {/* Appearance */}
        <section className="settings-card">
          <h2 className="card-title">Appearance</h2>
          <div className="form-field">
            <label>Theme</label>
            <div className="theme-options">
              <button
                className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
                onClick={() => setTheme('light')}
              >
                <span className="theme-icon">☀️</span>
                Light
              </button>
              <button
                className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
                onClick={() => setTheme('dark')}
              >
                <span className="theme-icon">🌙</span>
                Dark
              </button>
              <button
                className={`theme-btn ${theme === 'auto' ? 'active' : ''}`}
                onClick={() => setTheme('auto')}
              >
                <span className="theme-icon">💻</span>
                Auto
              </button>
            </div>
          </div>
        </section>

        {/* Privacy */}
        <section className="settings-card">
          <h2 className="card-title">Privacy</h2>
          <div className="form-field">
            <label>Profile Visibility</label>
            <select
              value={privacy.profileVisibility}
              onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
            >
              <option value="public">Public</option>
              <option value="team">Team Only</option>
              <option value="private">Private</option>
            </select>
          </div>
          <div className="toggle-list">
            <div className="toggle-row">
              <div className="toggle-label-group">
                <span className="toggle-label">Show Email Address</span>
                <span className="toggle-desc">Allow team members to see your email</span>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={privacy.showEmail}
                  onChange={() => handlePrivacyChange('showEmail', !privacy.showEmail)}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </section>

        {/* Account Information */}
        <section className="settings-card">
          <h2 className="card-title">Account Information</h2>
          <div className="info-box">
            <div className="info-item">
              <span className="info-label">Account Created</span>
              <span className="info-value">January 15, 2024</span>
            </div>
            <div className="info-item">
              <span className="info-label">Last Login</span>
              <span className="info-value">Today at 10:30 AM</span>
            </div>
            <div className="info-item">
              <span className="info-label">Account ID</span>
              <span className="info-value">USR-2024-00123</span>
            </div>
          </div>
        </section>

        {/* Delete Account */}
        <section className="settings-card danger-card">
          <h2 className="card-title">Delete Account</h2>
          <p className="danger-text">
            Once you delete your account, there is no going back. Please be certain.
          </p>
          <button className="btn-delete-account" onClick={handleDeleteAccount}>
            Delete My Account
          </button>
        </section>

        {/* Action Buttons */}
        <div className="settings-actions">
          <button className="btn-save" onClick={handleSaveChanges}>
            Save Changes
          </button>
          <button className="btn-cancel" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
