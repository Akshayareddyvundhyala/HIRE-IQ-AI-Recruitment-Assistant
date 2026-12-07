import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { logout } from '../../services/authService';
import './RecruiterLayout.css';

/**
 * Recruiter Layout Component
 * Consistent navigation layout for all recruiter pages
 */
function RecruiterLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      if (userData && (userData.name || userData.email)) {
        setUser(userData);
      }
    } catch (error) {
      console.error('Error loading recruiter user:', error);
    }
  }, [location.pathname]);

  const getUserInitials = () => {
    const name = user?.name?.trim();
    if (!name) return 'R';
    const parts = name.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  const displayName = user?.name?.trim() || 'Recruiter';

  const toggleProfileDropdown = () => {
    setProfileDropdownOpen(!profileDropdownOpen);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
      navigate('/', { replace: true });
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="dashboard-layout">
      {/* Top Navigation Bar */}
      <header className="dashboard-topnav">
        <div className="topnav-container">
          <div className="topnav-logo">
            <svg className="logo-icon" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="url(#topGradient1)" />
              <path d="M2 17L12 22L22 17V12L12 17L2 12V17Z" fill="url(#topGradient2)" />
              <defs>
                <linearGradient id="topGradient1" x1="2" y1="2" x2="22" y2="12" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#4F46E5" />
                  <stop offset="1" stopColor="#7C3AED" />
                </linearGradient>
                <linearGradient id="topGradient2" x1="2" y1="12" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#06B6D4" />
                  <stop offset="1" stopColor="#7C3AED" />
                </linearGradient>
              </defs>
            </svg>
            <span className="logo-text">HIRE-IQ</span>
          </div>

          <nav className="topnav-links">
            <Link to="/dashboard" className={`topnav-link ${isActive('/dashboard') ? 'active' : ''}`}>
              <span className="nav-icon">🏠</span>
              <span className="nav-text">Dashboard</span>
            </Link>
            <Link to="/job-description" className={`topnav-link ${isActive('/job-description') ? 'active' : ''}`}>
              <span className="nav-icon">📋</span>
              <span className="nav-text">Job Descriptions</span>
            </Link>
            <Link to="/jobs" className={`topnav-link ${isActive('/jobs') ? 'active' : ''}`}>
              <span className="nav-icon">💼</span>
              <span className="nav-text">Jobs</span>
            </Link>
            <Link to="/resume-comparison" className={`topnav-link ${isActive('/resume-comparison') ? 'active' : ''}`}>
              <span className="nav-icon">⚖️</span>
              <span className="nav-text">Candidate Comparison</span>
            </Link>
          </nav>

          <div className="topnav-right">
            <div className="profile-dropdown-container">
              <button className="profile-btn" onClick={toggleProfileDropdown}>
                <div className="profile-avatar">{getUserInitials()}</div>
                <span className="profile-name">{displayName}</span>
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

      {/* Main Content */}
      <div className="dashboard-content">
        {children}
      </div>
    </div>
  );
}

export default RecruiterLayout;
