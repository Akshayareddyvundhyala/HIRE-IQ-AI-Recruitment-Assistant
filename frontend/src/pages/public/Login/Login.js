import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../../../services/authService';
import './Login.css';

/**
 * Login Page Component
 * Premium authentication interface inspired by Stripe, Vercel, Notion, Clerk
 */
function Login() {
  const navigate = useNavigate();
  
  // Form state
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  // Error state
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  /**
   * Handle input changes
   */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  /**
   * Validate email format
   */
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  /**
   * Validate form
   */
  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    
    if (validateForm()) {
      setLoading(true);
      try {
        const result = await login(formData.email, formData.password);
        console.log('Login successful:', result);
        
        // Get user role and navigate accordingly
        const user = result.data.user;
        if (user.role === 'admin') {
          navigate('/admin', { replace: true });
        } else if (user.role === 'recruiter') {
          navigate('/dashboard', { replace: true });
        } else {
          navigate('/resume-analysis', { replace: true });
        }
      } catch (error) {
        console.error('Login error:', error);
        setApiError(error.message || 'Login failed. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  /**
   * Handle Google login
   */
  const handleGoogleLogin = () => {
    // Initialize Google OAuth with authorization code flow
    const GOOGLE_CLIENT_ID = '905042421084-ov81lkoqng33e2s4knrvlqi4ng5qg1ut.apps.googleusercontent.com';
    const REDIRECT_URI = 'http://localhost:5174/auth/google/callback';
    
    const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
      `client_id=${GOOGLE_CLIENT_ID}&` +
      `redirect_uri=${encodeURIComponent(REDIRECT_URI)}&` +
      `response_type=code&` +
      `scope=openid%20email%20profile&` +
      `access_type=offline&` +
      `prompt=select_account`;
    
    // Redirect to Google OAuth
    window.location.href = googleAuthUrl;
  };

  /**
   * Handle Google OAuth callback
   */
  const handleGoogleCallback = async (googleToken) => {
    setLoading(true);
    setApiError('');
    
    try {
      const response = await fetch('http://127.0.0.1:8000/api/auth/google', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ google_token: googleToken }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        // Save token and user data
        localStorage.setItem('token', data.access_token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        // Navigate based on role
        const user = data.user;
        if (user.role === 'recruiter') {
          navigate('/dashboard', { replace: true });
        } else {
          navigate('/resume-analysis', { replace: true });
        }
      } else {
        setApiError(data.detail || 'Google login failed');
      }
    } catch (error) {
      console.error('Google login error:', error);
      setApiError('Failed to connect with Google. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Side - Illustration */}
        <div className="auth-illustration">
          <div className="illustration-content">
            <h2 className="illustration-title">AI-Powered Hiring</h2>
            <p className="illustration-subtitle">
              Streamline your recruitment process with intelligent resume screening
            </p>
            
            <div className="process-flow">
              <div className="process-step">
                <div className="process-icon">📄</div>
                <div className="process-label">Resume</div>
                <div className="process-arrow">↓</div>
              </div>
              <div className="process-step">
                <div className="process-icon">🤖</div>
                <div className="process-label">AI Analysis</div>
                <div className="process-arrow">↓</div>
              </div>
              <div className="process-step">
                <div className="process-icon">📊</div>
                <div className="process-label">Candidate Score</div>
                <div className="process-arrow">↓</div>
              </div>
              <div className="process-step">
                <div className="process-icon">✓</div>
                <div className="process-label">Hiring</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="auth-form-section">
          <div className="auth-card">
            <div className="auth-header">
              <h1 className="auth-title">Welcome Back</h1>
              <p className="auth-subtitle">
                Login to continue using HIRE-IQ
              </p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {/* API Error Message */}
              {apiError && (
                <div className="alert alert-error" style={{
                  padding: '12px',
                  marginBottom: '16px',
                  backgroundColor: '#fee',
                  border: '1px solid #fcc',
                  borderRadius: '8px',
                  color: '#c33'
                }}>
                  {apiError}
                </div>
              )}

              {/* Email Field */}
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-input ${errors.email ? 'input-error' : ''}`}
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <span className="error-message">{errors.email}</span>
                )}
              </div>

              {/* Password Field */}
              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`form-input ${errors.password ? 'input-error' : ''}`}
                  placeholder="Enter your password"
                />
                {errors.password && (
                  <span className="error-message">{errors.password}</span>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="form-row">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    className="checkbox-input"
                  />
                  <span>Remember me</span>
                </label>
                <Link to="/forgot-password" className="forgot-password">
                  Forgot Password?
                </Link>
              </div>

              {/* Login Button */}
              <button type="submit" className="btn-auth-primary" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>

              {/* Divider */}
              <div className="divider">
                <span>or</span>
              </div>

              {/* Google Login Button */}
              <button
                type="button"
                onClick={handleGoogleLogin}
                className="btn-google"
              >
                <svg className="google-icon" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Login with Google
              </button>
            </form>

            {/* Footer */}
            <div className="auth-footer">
              <p>
                Don't have an account?{' '}
                <Link to="/register" className="auth-link">
                  Register
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
