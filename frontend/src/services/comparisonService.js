/**
 * Comparison Service
 * API calls for candidate comparison functionality
 */

const API_BASE_URL = 'http://127.0.0.1:8000/api';

/**
 * Compare two candidates for a job
 */
export const compareCandidates = async (jobId, applicationIds) => {
  try {
    const token = localStorage.getItem('authToken') || localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}/comparison/compare`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        job_id: jobId,
        application_ids: applicationIds
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Comparison failed');
    }

    return {
      success: true,
      data: data
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Failed to compare candidates'
    };
  }
};

export default {
  compareCandidates
};
