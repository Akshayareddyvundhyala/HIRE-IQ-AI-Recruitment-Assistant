import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Role-Based Route Component
 * Restricts access based on user role
 * 
 * @param {Array} allowedRoles - Array of roles that can access this route
 * @param {Component} children - Child component to render if authorized
 */
function RoleRoute({ children, allowedRoles = [] }) {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <div>Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check if user has required role
  const userRole = user?.role || 'candidate';
  
  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    // Redirect to appropriate dashboard based on role
    switch (userRole) {
      case 'admin':
        return <Navigate to="/settings" replace />;
      case 'recruiter':
        return <Navigate to="/dashboard" replace />;
      case 'candidate':
        return <Navigate to="/profile" replace />;
      default:
        return <Navigate to="/" replace />;
    }
  }

  return children;
}

export default RoleRoute;
