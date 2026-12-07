/**
 * Recruiter Service
 * API calls for recruiter-specific functionality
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

/**
 * Get applicants for a specific job
 */
export const getJobApplicants = async (jobId, includeExplanation = false) => {
  try {
    const url = includeExplanation 
      ? `${API_BASE_URL}/applicants/job/${jobId}?include_explanation=true`
      : `${API_BASE_URL}/applicants/job/${jobId}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: getAuthHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Failed to fetch applicants');
    }

    // Backend returns: { job_id, total_applicants, applicants: [...] }
    return {
      success: true,
      data: data.applicants || [],
      total: data.total_applicants || 0
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Failed to fetch applicants'
    };
  }
};

/**
 * Get ranked candidates for a specific job
 */
export const getRankedCandidates = async (jobId, includeExplanation = false) => {
  try {
    const url = includeExplanation
      ? `${API_BASE_URL}/ranking/job/${jobId}?include_explanation=true`
      : `${API_BASE_URL}/ranking/job/${jobId}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: getAuthHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Failed to fetch ranking');
    }

    // Backend returns: { job_id, total_candidates, ranking: [...] }
    return {
      success: true,
      data: data.ranking || data.ranked_applicants || [],
      total: data.total_candidates || data.total_applicants || 0
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Failed to fetch ranking'
    };
  }
};

/**
 * Update application status (shortlist/reject)
 */
export const updateApplicationStatus = async (applicationId, status) => {
  try {
    const response = await fetch(`${API_BASE_URL}/status/${applicationId}?status=${status}`, {
      method: 'PUT',
      headers: getAuthHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Failed to update status');
    }

    // Backend returns: { message, application_id, status }
    return {
      success: true,
      data: {
        applicationId: data.application_id,
        status: data.status
      },
      message: data.message || 'Status updated successfully'
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Failed to update status'
    };
  }
};

/**
 * Get recruiter dashboard statistics (mock for now)
 */
export const getRecruiterStats = async () => {
  return {
    success: true,
    data: {
      totalCandidates: 142,
      activeJobs: 8,
      scheduledInterviews: 12,
      avgTimeToHire: 18
    }
  };
};

/**
 * Get recruiter profile (mock for now)
 */
export const getRecruiterProfile = async (recruiterId) => {
  return {
    success: true,
    data: {
      id: recruiterId,
      name: 'Recruiter Name',
      email: 'recruiter@example.com',
      role: 'recruiter',
      company: 'Tech Corp',
      department: 'HR'
    }
  };
};

/**
 * Update recruiter profile (mock for now)
 */
export const updateRecruiterProfile = async (recruiterId, updates) => {
  return {
    success: true,
    message: 'Profile updated successfully',
    data: updates
  };
};

export default {
  getJobApplicants,
  getRankedCandidates,
  updateApplicationStatus,
  getRecruiterStats,
  getRecruiterProfile,
  updateRecruiterProfile
};
