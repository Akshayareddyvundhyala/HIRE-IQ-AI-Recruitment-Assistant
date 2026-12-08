/**
 * Auth Service
 * Mock authentication API calls with simulated delays
 */

import { users } from '../data/authData';

// Simulated API delay
const API_DELAY = 1000;

/**
 * Login user
 */
export const login = (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        const { password, ...userWithoutPassword } = user;
        const token = `mock_token_${Date.now()}`;
        
        // Store in localStorage
        localStorage.setItem('authToken', token);
        localStorage.setItem('user', JSON.stringify(userWithoutPassword));
        
        resolve({
          success: true,
          data: {
            user: userWithoutPassword,
            token
          },
          message: 'Login successful'
        });
      } else {
        reject({
          success: false,
          message: 'Invalid email or password'
        });
      }
    }, API_DELAY);
  });
};

/**
 * Register new user
 */
export const register = (userData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Check if email already exists
      const existingUser = users.find(u => u.email === userData.email);
      
      if (existingUser) {
        reject({
          success: false,
          message: 'Email already registered'
        });
      } else {
        const newUser = {
          id: users.length + 1,
          ...userData,
          avatar: userData.name.split(' ').map(n => n[0]).join('').toUpperCase()
        };
        
        const { password, ...userWithoutPassword } = newUser;
        const token = `mock_token_${Date.now()}`;
        
        // Add to users array (in real app, this would be on backend)
        users.push(newUser);
        
        // Store in localStorage
        localStorage.setItem('authToken', token);
        localStorage.setItem('user', JSON.stringify(userWithoutPassword));
        
        resolve({
          success: true,
          data: {
            user: userWithoutPassword,
            token
          },
          message: 'Registration successful'
        });
      }
    }, API_DELAY);
  });
};

/**
 * Logout user
 */
export const logout = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      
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
