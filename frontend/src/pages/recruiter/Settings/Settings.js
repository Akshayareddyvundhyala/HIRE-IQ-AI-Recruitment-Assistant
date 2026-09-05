import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../../../services/authService';
import './Settings.css';

/**
 * Settings Page Component
 * Manage account settings and notification preferences
 */
function Settings() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  
  // Get user from localStorage
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  // Settings state
  const [settings, setSettings] = useState({
    emailNotifications: true,
    applicationNotifications: true
  });

  // Load saved preferences on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('recruiterSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  /**
   * Toggle sidebar (for mobile)
   */
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  /**
   * Toggle profile dropdown
   */
  const toggleProfileDropdown = () => {
    setProfileDropdownOpen(!profileDropdownOpen);
  };

  /**
   * Handle logout
   */
  const handleLogout = async () => {
    try {
      await logout();
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
      navigate('/', { replace: true });
    }
  };

  /**
   * Toggle email notifications
   */
  const toggleEmailNotifications = () => {
    setSettings(prev => ({
      ...prev,
      emailNotifications: !prev.emailNotifications
    }));
  };

  /**
   * Toggle application notifications
   */
  const toggleApplicationNotifications = () => {
    setSettings(prev => ({
      ...prev,
      applicationNotifications: !prev.applicationNotifications
    }));
  };

  /**
   * Save settings
   */
  const handleSaveSettings = () => {
    try {
      localStorage.setItem('recruiterSettings', JSON.stringify(settings));
      setSuccessMessage('Settings saved successfully');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Failed to save settings:', error);
      setSuccessMessage('Failed to save settings');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  /**
   * Reset settings to defaults
   */
  const handleResetSettings = () => {
    try {
      const defaultSettings = {
        emailNotifications: true,
        applicationNotifications: true
      };
      setSettings(defaultSettings);
      localStorage.setItem('recruiterSettings', JSON.stringify(defaultSettings));
      setSuccessMessage('Settings reset to defaults');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Failed to reset settings:', error);
      setSuccessMessage('Failed to reset settings');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <svg className="logo-icon" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="url(#sidebarGradient1)" />
              <path d="M2 17L12 22L22 17V12L12 17L2 12V17Z" fill="url(#sidebarGradient2)" />
              <defs>
                <linearGradient id="sidebarGradient1" x1="2" y1="2" x2="22" y2="12" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#4F46E5" />
                  <stop offset="1" stopColor="#7C3AED" />
                </linearGradient>
                <linearGradient id="sidebarGradient2" x1="2" y1="12" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#06B6D4" />
                  <stop offset="1" stopColor="#7C3AED" />
                </linearGradient>
              </defs>
            </svg>
            <span className="logo-text">AI Resume Screening</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <Link to="/dashboard" className="nav-item">
            <span className="nav-icon">🏠</span>
            <span className="nav-text">Dashboard</span>
          </Link>
          <Link to="/job-description" className="nav-item">
            <span className="nav-icon">📋</span>
            <span className="nav-text">Job Descriptions</span>
          </Link>
          <Link to="/candidate-ranking" className="nav-item">
            <span className="nav-icon">👥</span>
            <span className="nav-text">Candidates</span>
          </Link>
          <Link to="/resume-comparison" className="nav-item">
            <span className="nav-icon">⚖️</span>
            <span className="nav-text">Candidate Comparison</span>
          </Link>
          <Link to="/analytics" className="nav-item">
            <span className="nav-icon">📊</span>
            <span className="nav-text">Analytics</span>
          </Link>
          <Link to="/settings" className="nav-item active">
            <span className="nav-icon">⚙</span>
            <span className="nav-text">Settings</span>
          </Link>
          <button onClick={handleLogout} className="nav-item logout-btn">
            <span className="nav-icon">🚪</span>
            <span className="nav-text">Logout</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <p>AI Resume Screening</p>
          <p className="version">Version 1.0</p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="dashboard-main">
        {/* Top Navigation */}
        <header className="dashboard-topnav">
          <div className="topnav-container">
            <button className="hamburger-btn" onClick={toggleSidebar}>
              <span></span>
              <span></span>
              <span></span>
            </button>

            <div className="topnav-left">
              <div className="topnav-search">
                <input type="text" placeholder="Search candidates, jobs..." className="search-input" />
                <span className="search-icon">🔍</span>
              </div>
            </div>

            <div className="topnav-right">
              <button className="topnav-icon-btn" title="Notifications">
                🔔
              </button>
              <button className="topnav-icon-btn" title="Messages">
                💬
              </button>
              <div className="profile-dropdown-container">
                <button className="profile-btn" onClick={toggleProfileDropdown}>
                  <div className="profile-avatar">
                    {user.name ? user.name.charAt(0).toUpperCase() : 'R'}
                  </div>
                  <span className="profile-name">{user.name || 'Recruiter'}</span>
                  <span className="dropdown-arrow">▼</span>
                </button>
                {profileDropdownOpen && (
                  <div className="profile-dropdown">
                    <Link to="/recruiter-profile" className="dropdown-item">My Profile</Link>
                    <button onClick={handleLogout} className="dropdown-item">Logout</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Settings Content */}
        <div className="dashboard-content">
          <div className="content-header">
            <h1 className="page-heading">Settings</h1>
            <p className="page-subheading">Manage your account and notification preferences.</p>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="success-banner">
              <span className="success-icon">✅</span>
              <span>{successMessage}</span>
            </div>
          )}

          {/* Settings Sections */}
          <div className="settings-container">
            {/* Account Settings */}
            <section className="settings-card">
              <div className="settings-card-header">
                <span className="settings-icon">👤</span>
                <h2 className="settings-card-title">Account Settings</h2>
              </div>
              <div className="settings-card-body">
                <div className="settings-row">
                  <div className="settings-label">
                    <span className="label-icon">📝</span>
                    <span className="label-text">Name</span>
                  </div>
                  <div className="settings-value">
                    {user.name || 'Not set'}
                  </div>
                </div>
                <div className="settings-row">
                  <div className="settings-label">
                    <span className="label-icon">✉️</span>
                    <span className="label-text">Email</span>
                  </div>
                  <div className="settings-value">
                    {user.email || 'Not set'}
                  </div>
                </div>
                <div className="settings-row">
                  <div className="settings-label">
                    <span className="label-icon">🎭</span>
                    <span className="label-text">Role</span>
                  </div>
                  <div className="settings-value">
                    <span className="role-badge">
                      {user.role || 'Recruiter'}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Preferences */}
            <section className="settings-card">
              <div className="settings-card-header">
                <span className="settings-icon">🔔</span>
                <h2 className="settings-card-title">Preferences</h2>
              </div>
              <div className="settings-card-body">
                <div className="settings-row">
                  <div className="settings-label">
                    <span className="label-icon">📧</span>
                    <div className="label-content">
                      <span className="label-text">Email Notifications</span>
                      <span className="label-description">Receive email updates about your account</span>
                    </div>
                  </div>
                  <div className="settings-value">
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={settings.emailNotifications}
                        onChange={toggleEmailNotifications}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                    <span className="toggle-status">
                      {settings.emailNotifications ? 'ON' : 'OFF'}
                    </span>
                  </div>
                </div>
                <div className="settings-row">
                  <div className="settings-label">
                    <span className="label-icon">📱</span>
                    <div className="label-content">
                      <span className="label-text">Application Notifications</span>
                      <span className="label-description">Get notified when candidates apply</span>
                    </div>
                  </div>
                  <div className="settings-value">
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={settings.applicationNotifications}
                        onChange={toggleApplicationNotifications}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                    <span className="toggle-status">
                      {settings.applicationNotifications ? 'ON' : 'OFF'}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Actions */}
            <section className="settings-card">
              <div className="settings-card-header">
                <span className="settings-icon">⚡</span>
                <h2 className="settings-card-title">Actions</h2>
              </div>
              <div className="settings-card-body">
                <div className="settings-actions">
                  <button className="btn-save" onClick={handleSaveSettings}>
                    <span className="btn-icon">💾</span>
                    <span>Save Settings</span>
                  </button>
                  <button className="btn-reset" onClick={handleResetSettings}>
                    <span className="btn-icon">🔄</span>
                    <span>Reset Settings</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}
    </div>
  );
}

export default Settings;
