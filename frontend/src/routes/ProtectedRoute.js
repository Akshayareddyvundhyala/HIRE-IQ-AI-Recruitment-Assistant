import { Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { isTokenExpired } from '../services/authService';

/**
 * Protected Route Component
 * - Prevents unauthorized access to protected routes
 * - Prevents browser Back/Forward from restoring protected pages after logout
 * - Redirects users to appropriate dashboards based on role
 * Uses localStorage directly for simpler state management
 */
function ProtectedRoute({ children, allowedRoles = [] }) {
  const location = useLocation();

  // Check if user is logged in with a valid (non-expired) token
  const getUserFromStorage = () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const token = localStorage.getItem('authToken') || localStorage.getItem('token');
      if (!user || !user.email || !token || isTokenExpired(token)) {
        if (token && isTokenExpired(token)) {
          localStorage.removeItem('authToken');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
        return null;
      }
      return user;
    } catch (error) {
      console.error('Error parsing user from localStorage:', error);
      return null;
    }
  };

  const user = getUserFromStorage();
  const isAuthenticated = !!user;

  /**
   * Browser Back/Forward Protection
   * Prevents cached protected pages from being restored after logout
   */
  useEffect(() => {
    if (!isAuthenticated) {
      // User is not authenticated - prevent browser from caching this page
      // This stops Back/Forward from restoring the protected page after logout
      window.history.replaceState(null, '', '/');
      return;
    }

    // User is authenticated - verify they have the right role for this route
    if (allowedRoles.length > 0) {
      const userRole = user.role?.toLowerCase();
      const hasRequiredRole = allowedRoles.some(
        role => role.toLowerCase() === userRole
      );

      if (!hasRequiredRole) {
        // Wrong role - replace history to prevent back navigation
        window.history.replaceState(null, '', location.pathname);
      }
    }

    // Prevent caching of protected pages
    const preventCache = () => {
      // Check authentication on page show (handles Back/Forward navigation)
      const currentUser = getUserFromStorage();
      if (!currentUser) {
        // User logged out - redirect to home
        window.location.replace('/');
      } else if (allowedRoles.length > 0) {
        const currentUserRole = currentUser.role?.toLowerCase();
        const hasRole = allowedRoles.some(
          role => role.toLowerCase() === currentUserRole
        );
        
        if (!hasRole) {
          // Wrong role - redirect to appropriate dashboard
          if (currentUserRole === 'admin') {
            window.location.replace('/admin');
          } else if (currentUserRole === 'recruiter') {
            window.location.replace('/dashboard');
          } else if (currentUserRole === 'candidate') {
            window.location.replace('/resume-analysis');
          } else {
            window.location.replace('/');
          }
        }
      }
    };

    // Listen for pageshow event (triggered on Back/Forward)
    window.addEventListener('pageshow', preventCache);

    return () => {
      window.removeEventListener('pageshow', preventCache);
    };
  }, [isAuthenticated, allowedRoles, location.pathname, user]);

  // If not authenticated, redirect to home
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // If roles are specified, check if user has required role
  if (allowedRoles.length > 0) {
    const userRole = user.role?.toLowerCase();
    const hasRequiredRole = allowedRoles.some(
      role => role.toLowerCase() === userRole
    );

    if (!hasRequiredRole) {
      // User is authenticated but doesn't have the right role
      // Redirect to their appropriate dashboard
      if (userRole === 'admin') {
        return <Navigate to="/admin" replace />;
      } else if (userRole === 'recruiter') {
        return <Navigate to="/dashboard" replace />;
      } else if (userRole === 'candidate') {
        return <Navigate to="/resume-analysis" replace />;
      }
      // If role is unknown, redirect to home
      return <Navigate to="/" replace />;
    }
  }

  return children;
}

export default ProtectedRoute;
