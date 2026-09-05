import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../../../services/authService';
import './Dashboard.css';

/**
 * Dashboard Page Component
 * Recruiter Dashboard with navigation and overview
 */
function Dashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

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
   * Handle logout with browser history protection
   */
  const handleLogout = async () => {
    try {
      await logout();
      // Navigate to home with replace to prevent back navigation
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
      // Still navigate to home even if logout fails
      navigate('/', { replace: true });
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
          <Link to="/dashboard" className="nav-item active">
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
          <Link to="/settings" className="nav-item">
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
                  <div className="profile-avatar">RH</div>
                  <span className="profile-name">Recruiter</span>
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

        {/* Dashboard Content */}
        <div className="dashboard-content">
          <div className="content-header">
            <h1 className="page-heading">Dashboard Overview</h1>
            <p className="page-subheading">Welcome back! Create jobs and manage candidates to get started.</p>
          </div>

          {/* Empty State */}
          <section className="empty-state-section">
            <div className="empty-state-card">
              <div className="empty-state-icon">📊</div>
              <h2>No Data Available Yet</h2>
              <p>Start by creating job descriptions to see your recruitment analytics.</p>
              <div className="empty-state-actions">
                <Link to="/job-description" className="btn-primary">
                  📋 Create Job
                </Link>
                <Link to="/candidate-ranking" className="btn-secondary">
                  👥 View Candidates
                </Link>
              </div>
            </div>
          </section>

          {/* Quick Links */}
          <section className="quick-links-section">
            <h2 className="section-title">Quick Actions</h2>
            <div className="quick-links-grid">
              <Link to="/job-description" className="quick-link-card">
                <span className="quick-link-icon">📋</span>
                <h3>Create Job</h3>
                <p>Post new job descriptions</p>
              </Link>
              <Link to="/candidate-ranking" className="quick-link-card">
                <span className="quick-link-icon">👥</span>
                <h3>View Candidates</h3>
                <p>Review applicants for your jobs</p>
              </Link>
              <Link to="/analytics" className="quick-link-card">
                <span className="quick-link-icon">📊</span>
                <h3>Analytics</h3>
                <p>View recruitment statistics</p>
              </Link>
              <Link to="/settings" className="quick-link-card">
                <span className="quick-link-icon">⚙</span>
                <h3>Settings</h3>
                <p>Configure your preferences</p>
              </Link>
            </div>
          </section>
        </div>
      </div>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}
    </div>
  );
}

export default Dashboard;
