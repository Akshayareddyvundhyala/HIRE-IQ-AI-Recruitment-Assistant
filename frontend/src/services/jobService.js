/**
 * Job Service
 * Real job API calls to FastAPI backend
 */

const API_BASE_URL = 'http://127.0.0.1:8000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('authToken') || localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

const handleAuthFailure = (status, detail) => {
  if (status === 401) {
    localStorage.removeItem('authToken');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.replace('/login');
    throw new Error('Session expired. Please log in again.');
  }
  throw new Error(detail || 'Request failed');
};

/**
 * Get all jobs
 */
export const getJobs = async (filters = {}) => {
  console.log('[jobService] getJobs called');
  console.log('[jobService] API_BASE_URL:', API_BASE_URL);
  console.log('[jobService] Full URL will be:', `${API_BASE_URL}/jobs/`);
  
  try {
    console.log('[jobService] Making fetch request...');
    const response = await fetch(`${API_BASE_URL}/jobs/`, {
      method: 'GET',
      headers: getAuthHeaders()
    });

    console.log('[jobService] Response received:', response);
    console.log('[jobService] Response status:', response.status);
    console.log('[jobService] Response ok:', response.ok);

    if (!response.ok) {
      console.log('[jobService] Response not OK, parsing error...');
      const data = await response.json().catch(() => ({ detail: 'Server error' }));
      console.log('[jobService] Error data:', data);
      throw new Error(data.detail || 'Failed to fetch jobs');
    }

    const data = await response.json();
    console.log('[jobService] Response data:', data);
    console.log('[jobService] data.total:', data.total);
    console.log('[jobService] data.jobs length:', data.jobs?.length);

    // Backend returns: { total, jobs: [...] }
    const result = {
      success: true,
      data: data.jobs || [],
      total: data.total || 0
    };
    
    console.log('[jobService] Returning result:', result);
    return result;
  } catch (error) {
    console.error('[jobService] ERROR caught:');
    console.error('[jobService] Error type:', error.constructor.name);
    console.error('[jobService] Error message:', error.message);
    console.error('[jobService] Error object:', error);
    
    // Network error (backend not running)
    if (error.name === 'TypeError' && error.message === 'Failed to fetch') {
      console.error('[jobService] This is a network/CORS error');
      throw {
        success: false,
        message: 'Cannot connect to backend server. Please ensure the backend is running at http://127.0.0.1:8000'
      };
    }
    throw {
      success: false,
      message: error.message || 'Failed to fetch jobs'
    };
  }
};

/**
 * Get jobs created by the currently logged-in recruiter
 */
export const getMyJobs = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/jobs/my`, {
      method: 'GET',
      headers: getAuthHeaders()
    });

    const data = await response.json().catch(() => ({ detail: 'Server error' }));

    if (!response.ok) {
      handleAuthFailure(response.status, data.detail || 'Failed to fetch your jobs');
    }

    return {
      success: true,
      data: data.jobs || [],
      total: data.total || 0
    };
  } catch (error) {
    if (error.name === 'TypeError' && error.message === 'Failed to fetch') {
      throw {
        success: false,
        message: 'Cannot connect to backend server. Please ensure the backend is running at http://127.0.0.1:8000'
      };
    }
    throw {
      success: false,
      message: error.message || 'Failed to fetch your jobs'
    };
  }
};

/**
 * Get job by ID
 */
export const getJobById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/jobs/${id}`, {
      method: 'GET',
      headers: getAuthHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
      handleAuthFailure(response.status, data.detail || 'Job not found');
    }

    return {
      success: true,
      data: data
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Job not found'
    };
  }
};

/**
 * Create new job
 */
export const createJob = async (jobData) => {
  try {
    // Get user from localStorage to use as recruiter_id
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const recruiterId = user.id;

    if (!recruiterId) {
      throw new Error('User not authenticated');
    }

    // Backend expects: { recruiter_id, title, skills, experience, description }
    const payload = {
      recruiter_id: recruiterId,
      title: jobData.jobTitle || jobData.title,
      skills: jobData.requiredSkills || jobData.skills || '',
      experience: jobData.experienceRequired || jobData.experience || '',
      description: jobData.jobDescription || jobData.description || ''
    };

    const response = await fetch(`${API_BASE_URL}/jobs/`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      handleAuthFailure(response.status, data.detail || 'Failed to create job');
    }

    // Backend returns: { id, recruiter_id, title, skills, experience, description }
    return {
      success: true,
      data: data,
      message: 'Job created successfully'
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Failed to create job'
    };
  }
};

/**
 * Update job
 */
export const updateJob = async (id, jobData) => {
  try {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const recruiterId = jobData.recruiter_id || user.id || 1;

    const payload = {
      recruiter_id: recruiterId,
      title: jobData.jobTitle || jobData.title,
      skills: jobData.requiredSkills || jobData.skills || '',
      experience: jobData.experienceRequired || jobData.experience || '',
      description: jobData.jobDescription || jobData.description || '',
      status: jobData.status || 'active'
    };

    const response = await fetch(`${API_BASE_URL}/jobs/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      handleAuthFailure(response.status, data.detail || 'Failed to update job');
    }

    return {
      success: true,
      data: data,
      message: 'Job updated successfully'
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Failed to update job'
    };
  }
};

/**
 * Close/reopen job
 */
export const closeJob = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/jobs/${id}/close`, {
      method: 'PUT',
      headers: getAuthHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
      handleAuthFailure(response.status, data.detail || 'Failed to toggle job status');
    }

    return {
      success: true,
      data: data,
      message: data.status === 'closed' ? 'Job closed successfully' : 'Job reopened successfully'
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Failed to update job status'
    };
  }
};

/**
 * Delete job
 */
export const deleteJob = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/jobs/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
      handleAuthFailure(response.status, data.detail || 'Failed to delete job');
    }

    return {
      success: true,
      message: data.message || 'Job deleted successfully'
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Failed to delete job'
    };
  }
};

