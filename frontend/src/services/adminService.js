/**
 * Admin Service
 * API calls for admin-specific functionality
 */

const API_BASE_URL = 'http://127.0.0.1:8000/api';

/**
 * Get all candidates (admin only)
 */
export const getAllCandidates = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/candidates`);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.detail || 'Failed to fetch candidates');
    }
    
    return {
      success: true,
      data
    };
  } catch (error) {
    console.error('Get candidates error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

/**
 * Get candidate by ID (admin only)
 */
export const getCandidateById = async (candidateId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/candidates/${candidateId}`);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.detail || 'Failed to fetch candidate');
    }
    
    return {
      success: true,
      data
    };
  } catch (error) {
    console.error('Get candidate error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

/**
 * Delete candidate (admin only)
 */
export const deleteCandidate = async (candidateId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/candidates/${candidateId}`, {
      method: 'DELETE'
    });
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.detail || 'Failed to delete candidate');
    }
    
    return {
      success: true,
      data
    };
  } catch (error) {
    console.error('Delete candidate error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Alias for backward compatibility
export const deleteCandidateAdmin = deleteCandidate;

/**
 * Get all recruiters (admin only)
 */
export const getAllRecruiters = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/recruiters`);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.detail || 'Failed to fetch recruiters');
    }
    
    return {
      success: true,
      data
    };
  } catch (error) {
    console.error('Get recruiters error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

/**
 * Get recruiter by ID (admin only)
 */
export const getRecruiterById = async (recruiterId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/recruiters/${recruiterId}`);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.detail || 'Failed to fetch recruiter');
    }
    
    return {
      success: true,
      data
    };
  } catch (error) {
    console.error('Get recruiter error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

/**
 * Delete recruiter (admin only)
 */
export const deleteRecruiter = async (recruiterId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/recruiters/${recruiterId}`, {
      method: 'DELETE'
    });
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.detail || 'Failed to delete recruiter');
    }
    
    return {
      success: true,
      data
    };
  } catch (error) {
    console.error('Delete recruiter error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Alias for backward compatibility
export const deleteRecruiterAdmin = deleteRecruiter;

/**
 * Get all jobs (admin only)
 */
export const getAllJobs = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/jobs`);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.detail || 'Failed to fetch jobs');
    }
    
    return {
      success: true,
      data
    };
  } catch (error) {
    console.error('Get jobs error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Alias for backward compatibility
export const getAllJobsAdmin = getAllJobs;

/**
 * Get job by ID (admin only)
 */
export const getJobByIdAdmin = async (jobId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/jobs/${jobId}`);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.detail || 'Failed to fetch job');
    }
    
    return {
      success: true,
      data
    };
  } catch (error) {
    console.error('Get job error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

/**
 * Delete job (admin only)
 */
export const deleteJob = async (jobId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/jobs/${jobId}`, {
      method: 'DELETE'
    });
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.detail || 'Failed to delete job');
    }
    
    return {
      success: true,
      data
    };
  } catch (error) {
    console.error('Delete job error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Alias for backward compatibility
export const deleteJobAdmin = deleteJob;

export default {
  getAllCandidates,
  getCandidateById,
  deleteCandidate,
  deleteCandidateAdmin,
  getAllRecruiters,
  getRecruiterById,
  deleteRecruiter,
  deleteRecruiterAdmin,
  getAllJobs,
  getAllJobsAdmin,
  getJobByIdAdmin,
  deleteJob,
  deleteJobAdmin
};
