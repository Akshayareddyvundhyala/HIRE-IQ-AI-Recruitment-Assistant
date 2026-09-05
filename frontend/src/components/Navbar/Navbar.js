import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { logout } from '../../services/authService';
import './Navbar.css';

/**
 * Navbar Component
 * Modern SaaS-style navigation bar with premium design
 * Shows profile dropdown for logged-in candidates
 */
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const profileRef = useRef(null);

  /**
   * Load user from localStorage
   */
  useEffect(() => {
    const loadUser = () => {
      try {
        const userData = JSON.parse(localStorage.getItem('user') || '{}');
        if (userData && userData.email) {
          setUser(userData);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('Error loading user:', error);
        setUser(null);
      }
    };

    loadUser();

    // Listen for storage changes (when user logs in/out)
    window.addEventListener('storage', loadUser);
    return () => window.removeEventListener('storage', loadUser);
  }, [location.pathname]);

  /**
   * Close profile dropdown when clicking outside
   */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    if (isProfileOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isProfileOpen]);

  /**
   * Toggle mobile menu
   */
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  /**
   * Close mobile menu when a link is clicked
   */
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  /**
   * Toggle profile dropdown
   */
  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  /**
   * Check if the current route is active
   */
  const isActive = (path) => {
    return location.pathname === path;
  };

  /**
   * Handle logout with browser history protection
   */
  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setIsProfileOpen(false);
      // Navigate to home with replace to prevent back navigation
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
      // Still clear user and navigate even if logout fails
      localStorage.removeItem('user');
      localStorage.removeItem('authToken');
      setUser(null);
      setIsProfileOpen(false);
      navigate('/', { replace: true });
    }
  };

  /**
   * Get user initials for avatar
   */
  const getUserInitials = () => {
    if (!user || !user.name) return '?';
    const names = user.name.split(' ');
    if (names.length >= 2) {
      return `${names[0][0]}${names[1][0]}`.toUpperCase();
    }
    return user.name[0].toUpperCase();
  };

  /**
   * Check if user is a candidate
   */
  const isCandidate = user && user.role === 'candidate';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Left: Brand/Logo */}
        <div className="navbar-brand">
          <Link to="/" className="brand-link">
            {/* Modern Logo Icon */}
            <svg
              className="brand-logo"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2L2 7L12 12L22 7L12 2Z"
                fill="url(#gradient1)"
              />
              <path
                d="M2 17L12 22L22 17V12L12 17L2 12V17Z"
                fill="url(#gradient2)"
              />
              <defs>
                <linearGradient
                  id="gradient1"
                  x1="2"
                  y1="2"
                  x2="22"
                  y2="12"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#4F46E5" />
                  <stop offset="1" stopColor="#7C3AED" />
                </linearGradient>
                <linearGradient
                  id="gradient2"
                  x1="2"
                  y1="12"
                  x2="22"
                  y2="22"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#06B6D4" />
                  <stop offset="1" stopColor="#7C3AED" />
                </linearGradient>
              </defs>
            </svg>
            <span className="brand-text">AI Resume Screening</span>
          </Link>
        </div>

        {/* Center: Navigation Links */}
        <ul className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
          <li>
            <Link
              to="/"
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
              onClick={closeMenu}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
              onClick={closeMenu}
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Right: Action Buttons or Profile */}
        <div className="navbar-actions">
          {isCandidate ? (
            // Logged-in Candidate Profile
            <div className="profile-dropdown-container" ref={profileRef}>
              <button
                className="profile-button"
                onClick={toggleProfile}
                aria-label="Profile menu"
              >
                <div className="profile-avatar">
                  {getUserInitials()}
                </div>
                <span className="profile-name">{user.name}</span>
                <svg
                  className={`profile-arrow ${isProfileOpen ? 'open' : ''}`}
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                >
                  <path
                    d="M2.5 4.5L6 8L9.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Profile Dropdown */}
              {isProfileOpen && (
                <div className="profile-dropdown">
                  {/* User Info Header */}
                  <div className="profile-dropdown-header">
                    <div className="profile-dropdown-avatar">
                      {getUserInitials()}
                    </div>
                    <div className="profile-dropdown-info">
                      <div className="profile-dropdown-name">{user.name}</div>
                      <div className="profile-dropdown-role">Candidate</div>
                    </div>
                  </div>

                  <div className="profile-dropdown-divider"></div>

                  {/* Email */}
                  <div className="profile-dropdown-section">
                    <div className="profile-dropdown-label">
                      <span className="profile-icon">✉</span>
                      Email
                    </div>
                    <div className="profile-dropdown-value">{user.email}</div>
                  </div>

                  <div className="profile-dropdown-divider"></div>

                  {/* Menu Items */}
                  <Link
                    to="/my-profile"
                    className="profile-dropdown-item"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <span className="profile-icon">👤</span>
                    My Profile
                  </Link>

                  <div className="profile-dropdown-divider"></div>

                  <button
                    className="profile-dropdown-item logout-item"
                    onClick={handleLogout}
                  >
                    <span className="profile-icon">🚪</span>
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            // Not logged in or not a candidate - show Login/Register
            <>
              <Link to="/login" className="btn-login">
                Login
              </Link>
              <Link to="/register" className="btn-register">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger Menu */}
        <button
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
