import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Dashboard.css';
import {
  statsData,
  recentResumes,
  topCandidates,
  jobOpenings,
  hiringPipeline,
  recentActivity
} from '../../data/dashboardData';

/**
 * Dashboard Page Component
 * Premium Recruiter Dashboard with sidebar, top nav, and comprehensive overview
 */
function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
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
   * Handle logout
   */
  const handleLogout = () => {
    console.log('Logging out...');
    navigate('/login');
  };

  /**
   * Get status badge class
   */
  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'shortlisted':
        return 'status-success';
      case 'under review':
      case 'pending':
        return 'status-warning';
      case 'rejected':
        return 'status-danger';
      case 'active':
        return 'status-active';
      case 'closed':
        return 'status-closed';
      default:
        return 'status-default';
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
          <Link to="/upload-resume" className="nav-item">
            <span className="nav-icon">📄</span>
            <span className="nav-text">Upload Resume</span>
          </Link>
          <Link to="/job-description" className="nav-item">
            <span className="nav-icon">📋</span>
            <span className="nav-text">Job Descriptions</span>
          </Link>
          <Link to="/candidate-ranking" className="nav-item">
            <span className="nav-icon">👥</span>
            <span className="nav-text">Candidates</span>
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
                <span className="icon-badge">3</span>
                🔔
              </button>
              <button className="topnav-icon-btn" title="Messages">
                <span className="icon-badge">5</span>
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
                    <Link to="/profile" className="dropdown-item">My Profile</Link>
                    <Link to="/settings" className="dropdown-item">Settings</Link>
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
            <p className="page-subheading">Welcome back! Here's what's happening with your recruitment.</p>
          </div>

          {/* Statistics Cards */}
          <section className="stats-section">
            <div className="stats-grid">
              {statsData.map((stat) => (
                <div key={stat.id} className="stat-card">
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-content">
                    <p className="stat-title">{stat.title}</p>
                    <h3 className="stat-value">{stat.value}</h3>
                    <span className={`stat-growth ${stat.isPositive ? 'positive' : 'negative'}`}>
                      {stat.growth}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Resume Uploads */}
          <section className="section">
            <div className="section-header">
              <h2 className="section-title">Recent Resume Uploads</h2>
              <Link to="/upload-resume" className="section-link">View All</Link>
            </div>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Job Role</th>
                    <th>Upload Date</th>
                    <th>ATS Score</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentResumes.map((resume) => (
                    <tr key={resume.id}>
                      <td className="candidate-cell">
                        <div className="candidate-avatar">{resume.candidate.split(' ').map(n => n[0]).join('')}</div>
                        <span>{resume.candidate}</span>
                      </td>
                      <td>{resume.jobRole}</td>
                      <td>{resume.uploadDate}</td>
                      <td>
                        <div className="score-badge">{resume.atsScore}%</div>
                      </td>
                      <td>
                        <span className={`status-badge ${getStatusClass(resume.status)}`}>
                          {resume.status}
                        </span>
                      </td>
                      <td>
                        <button className="action-btn">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Top Performing Candidates */}
          <section className="section">
            <div className="section-header">
              <h2 className="section-title">Top Performing Candidates</h2>
              <Link to="/candidate-ranking" className="section-link">View All</Link>
            </div>
            <div className="candidates-grid">
              {topCandidates.map((candidate) => (
                <div key={candidate.id} className="candidate-card">
                  <div className="candidate-header">
                    <div className="candidate-photo">{candidate.avatar}</div>
                    <div className="candidate-info">
                      <h4 className="candidate-name">{candidate.name}</h4>
                      <p className="candidate-role">{candidate.jobRole}</p>
                    </div>
                  </div>
                  <div className="candidate-details">
                    <p className="candidate-experience">📅 {candidate.experience}</p>
                    <div className="candidate-skills">
                      {candidate.skills.map((skill, index) => (
                        <span key={index} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <div className="candidate-footer">
                    <div className="match-score">
                      <span className="score-label">AI Match</span>
                      <span className="score-value">{candidate.matchScore}%</span>
                    </div>
                    <button className="btn-view-profile">View Profile</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Latest Job Openings & Hiring Pipeline Row */}
          <div className="two-column-section">
            {/* Latest Job Openings */}
            <section className="section">
              <div className="section-header">
                <h2 className="section-title">Latest Job Openings</h2>
                <Link to="/job-description" className="section-link">View All</Link>
              </div>
              <div className="job-cards">
                {jobOpenings.map((job) => (
                  <div key={job.id} className="job-card">
                    <div className="job-header">
                      <h4 className="job-title">{job.title}</h4>
                      <span className={`status-badge ${getStatusClass(job.status)}`}>
                        {job.status}
                      </span>
                    </div>
                    <p className="job-location">📍 {job.location}</p>
                    <div className="job-footer">
                      <span className="job-applicants">👥 {job.applicants} applicants</span>
                      <span className="job-date">📅 {job.postedDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Hiring Pipeline */}
            <section className="section">
              <div className="section-header">
                <h2 className="section-title">Hiring Progress</h2>
              </div>
              <div className="pipeline-container">
                {hiringPipeline.map((stage, index) => (
                  <div key={index} className="pipeline-stage">
                    <div className="pipeline-box">
                      <p className="pipeline-stage-name">{stage.stage}</p>
                      <h3 className="pipeline-count">{stage.count}</h3>
                      <p className="pipeline-percentage">{stage.percentage}%</p>
                    </div>
                    {index < hiringPipeline.length - 1 && (
                      <div className="pipeline-arrow">↓</div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Notifications Panel & Charts Row */}
          <div className="two-column-section">
            {/* Recent Activity */}
            <section className="section">
              <div className="section-header">
                <h2 className="section-title">Recent Activity</h2>
              </div>
              <div className="activity-list">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="activity-item">
                    <span className="activity-icon">{activity.icon}</span>
                    <div className="activity-content">
                      <p className="activity-message">{activity.message}</p>
                      <p className="activity-time">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Charts Placeholder */}
            <section className="section">
              <div className="section-header">
                <h2 className="section-title">Applications Overview</h2>
              </div>
              <div className="chart-placeholder">
                <div className="chart-bars">
                  <div className="bar" style={{ height: '60%' }}></div>
                  <div className="bar" style={{ height: '85%' }}></div>
                  <div className="bar" style={{ height: '45%' }}></div>
                  <div className="bar" style={{ height: '70%' }}></div>
                  <div className="bar" style={{ height: '90%' }}></div>
                  <div className="bar" style={{ height: '55%' }}></div>
                </div>
                <div className="chart-labels">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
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

export default Dashboard;
