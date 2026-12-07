import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Google OAuth Callback Handler
 * Processes the OAuth response and logs the user in
 */
function GoogleCallback() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [status, setStatus] = useState('Processing...');

  useEffect(() => {
    const handleGoogleCallback = async () => {
      try {
        setStatus('Reading authorization code...');
        
        // Get the authorization code from URL query params
        const urlParams = new URLSearchParams(window.location.search);
        const code = urlParams.get('code');
        const errorParam = urlParams.get('error');

        // Check for errors from Google
        if (errorParam) {
          setError(`Google authentication failed: ${errorParam}`);
          setTimeout(() => navigate('/login'), 3000);
          return;
        }

        if (!code) {
          setError('No authorization code received from Google');
          setTimeout(() => navigate('/login'), 3000);
          return;
        }

        console.log('Authorization code received, exchanging for token...');
        setStatus('Exchanging code for token...');

        // Exchange code for token via backend
        const response = await fetch('http://127.0.0.1:8000/api/auth/google', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ 
            code: code,
            redirect_uri: 'http://localhost:5174/auth/google/callback'
          }),
        });

        const data = await response.json();
        console.log('Backend response:', data);

        if (response.ok) {
          setStatus('Login successful! Redirecting...');
          
          // Save token and user data
          localStorage.setItem('authToken', data.access_token);
          localStorage.setItem('token', data.access_token);
          localStorage.setItem('user', JSON.stringify(data.user));

          // Navigate based on role
          const user = data.user;
          setTimeout(() => {
            if (user.role === 'recruiter') {
              navigate('/dashboard', { replace: true });
            } else if (user.role === 'admin') {
              navigate('/admin', { replace: true });
            } else {
              navigate('/resume-analysis', { replace: true });
            }
          }, 500);
        } else {
          console.error('Backend error:', data);
          setError(data.detail || 'Google login failed');
          setTimeout(() => navigate('/login'), 3000);
        }
      } catch (error) {
        console.error('Google login error:', error);
        setError(`Failed to connect: ${error.message}`);
        setTimeout(() => navigate('/login'), 3000);
      }
    };

    handleGoogleCallback();
  }, [navigate]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      fontFamily: 'Poppins, sans-serif',
      padding: '2rem'
    }}>
      {error ? (
        <div style={{
          textAlign: 'center',
          padding: '2rem',
          backgroundColor: '#fee',
          border: '1px solid #fcc',
          borderRadius: '12px',
          maxWidth: '500px',
          width: '100%'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '1rem' }}>❌</div>
          <h2 style={{ color: '#c33', marginBottom: '1rem' }}>Authentication Error</h2>
          <p style={{ color: '#666', marginBottom: '1rem' }}>{error}</p>
          <p style={{ color: '#999', fontSize: '14px' }}>Redirecting to login page...</p>
        </div>
      ) : (
        <div style={{ textAlign: 'center', maxWidth: '400px', width: '100%' }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '4px solid #e5e7eb',
            borderTop: '4px solid #4f46e5',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 2rem'
          }}></div>
          <h2 style={{ color: '#111827', marginBottom: '0.5rem', fontSize: '24px' }}>
            Completing Google Sign-In
          </h2>
          <p style={{ color: '#6b7280', fontSize: '16px', marginBottom: '1rem' }}>{status}</p>
          <p style={{ color: '#9ca3af', fontSize: '14px' }}>Please wait, this may take a moment...</p>
        </div>
      )}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}

export default GoogleCallback;
