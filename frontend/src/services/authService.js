/**
 * Auth Service
 * Real authentication API calls to FastAPI backend.
 * The backend now issues a proper JWT; we store it and send it as Bearer token.
 */

const API_BASE_URL  = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

/**
 * Login user
 * Backend returns: { access_token, token_type, user: { id, name, email, role } }
 */
export const login = async (email, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Login failed');
    }

    const { access_token, user } = data;

    // Store real JWT in localStorage
    localStorage.setItem('authToken', access_token);
    localStorage.setItem('token', access_token);
    localStorage.setItem('user', JSON.stringify(user));

    return {
      success: true,
      data: { user, token: access_token },
      message: 'Login successful',
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Invalid email or password',
    };
  }
};

/**
 * Register new user
 * Backend returns: { id, name, email, role } (UserResponse)
 * Then we log the user in automatically to get a token.
 */
export const register = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Registration failed');
    }

    // Auto-login after successful registration to obtain JWT
    const loginResult = await login(userData.email, userData.password);
    return {
      success: true,
      data: loginResult.data,
      message: 'Registration successful',
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Registration failed',
    };
  }
};

/**
 * Logout user — clears JWT and user data from localStorage
 */
export const logout = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      localStorage.removeItem('authToken');
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      // Prevent Back/Forward from restoring protected pages
      window.history.pushState(null, '', '/');

      resolve({ success: true, message: 'Logout successful' });
    }, 500);
  });
};

export const isTokenExpired = (token) => {
  if (!token) return true;
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return true;
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(base64));
    if (!payload.exp) return false;
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

/**
 * Get current user from localStorage
 */
export const getCurrentUser = () => {
  const userStr = localStorage.getItem('user');
  const token = localStorage.getItem('authToken') || localStorage.getItem('token');
  if (userStr && token && !isTokenExpired(token)) {
    return JSON.parse(userStr);
  }
  return null;
};

/**
 * Check if user has a stored auth token
 */
export const isAuthenticated = () => {
  const token = localStorage.getItem('authToken') || localStorage.getItem('token');
  return !!token && !isTokenExpired(token);
};

/**
 * Verify the stored token is still valid by calling /api/auth/me
 * Returns the user object on success, null on failure.
 */
export const verifyToken = async () => {
  const token = localStorage.getItem('authToken');
  if (!token) return null;

  try {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      // Token expired or invalid — clear storage
      localStorage.removeItem('authToken');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return null;
    }

    const user = await response.json();
    // Refresh stored user data
    localStorage.setItem('user', JSON.stringify(user));
    return user;
  } catch {
    return null;
  }
};
