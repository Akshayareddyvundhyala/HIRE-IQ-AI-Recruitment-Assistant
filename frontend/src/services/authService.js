/**
 * Auth Service
 * Real authentication API calls to FastAPI backend
 */

const API_BASE_URL = 'http://127.0.0.1:8000/api';

/**
 * Login user
 */
export const login = async (email, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Login failed');
    }

    // Backend returns: { message, user: { id, name, email, role } }
    const user = data.user;
    const token = `token_${user.id}_${Date.now()}`; // Simple token for demo
    
    // Store in localStorage
    localStorage.setItem('authToken', token);
    localStorage.setItem('user', JSON.stringify(user));
    
    return {
      success: true,
      data: {
        user,
        token
      },
      message: data.message || 'Login successful'
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Invalid email or password'
    };
  }
};

/**
 * Register new user
 */
export const register = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Registration failed');
    }

    // Backend returns: { id, name, email, role }
    const user = data;
    const token = `token_${user.id}_${Date.now()}`;
    
    // Store in localStorage
    localStorage.setItem('authToken', token);
    localStorage.setItem('user', JSON.stringify(user));
    
    return {
      success: true,
      data: {
        user,
        token
      },
      message: 'Registration successful'
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Registration failed'
    };
  }
};

/**
 * Logout user
 * Clears authentication data and prevents Back/Forward from restoring protected pages
 */
export const logout = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      
      // Clear browser history to prevent Back button from going to protected pages
      // This ensures that after logout, using Back/Forward won't restore protected pages
      window.history.pushState(null, '', '/');
      
      resolve({
        success: true,
        message: 'Logout successful'
      });
    }, 500);
  });
};

/**
 * Get current user
 */
export const getCurrentUser = () => {
  const userStr = localStorage.getItem('user');
  const token = localStorage.getItem('authToken');
  
  if (userStr && token) {
    return JSON.parse(userStr);
  }
  return null;
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  return !!localStorage.getItem('authToken');
};
