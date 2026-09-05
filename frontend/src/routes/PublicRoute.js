import { Navigate } from 'react-router-dom';
import { useEffect } from 'react';

/**
 * Public Route Component
 * Redirects authenticated users away from login/register pages
 * Prevents login page from appearing in history for logged-in users
 */
function PublicRoute({ children }) {
  // Check if user is logged in
  const getUserFromStorage = () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      return user && user.email ? user : null;
    } catch (error) {
      console.error('Error parsing user from localStorage:', error);
      return null;
    }
  };

  const user = getUserFromStorage();
  const isAuthenticated = !!user;

  /**
   * If user is authenticated, redirect to their appropriate dashboard
   * This prevents login/register pages from being accessible when logged in
   */
  if (isAuthenticated) {
    const userRole = user.role?.toLowerCase();
    
    // Redirect to role-specific dashboard
    if (userRole === 'admin') {
      return <Navigate to="/admin" replace />;
    } else if (userRole === 'recruiter') {
      return <Navigate to="/dashboard" replace />;
    } else if (userRole === 'candidate') {
      return <Navigate to="/resume-analysis" replace />;
    }
    
    // Default fallback
    return <Navigate to="/" replace />;
  }

  // User is not authenticated, allow access to public pages
  return children;
}

export default PublicRoute;
