/**
 * Application Service
 * API calls for job application management
 */

const API_BASE_URL = 'http://127.0.0.1:8000/api';

/**
 * Apply for a job
 */
export const applyForJob = async (candidateId, resumeId, jobId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/applications/apply?candidate_id=${candidateId}&resume_id=${resumeId}&job_id=${jobId}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Application failed');
    }

    // Backend returns: { message, application_id, candidate_id, job_id, match_score, ats_score, status }
    return {
      success: true,
      data: {
        applicationId: data.application_id,
        candidateId: data.candidate_id,
        jobId: data.job_id,
        matchScore: data.match_score,
        atsScore: data.ats_score,
        status: data.status
      },
      message: data.message || 'Application submitted successfully'
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Application failed'
    };
  }
};

/**
 * Get all applications
 */
export const getApplications = async (filters = {}) => {
  // Not yet implemented
  return {
    success: true,
    data: []
  };
};

/**
 * Get application by ID
 */
export const getApplicationById = async (applicationId) => {
  // Not yet implemented
  return {
    success: true,
    data: {
      id: applicationId,
      candidateId: 1,
      jobId: 1,
      status: 'Pending',
      appliedDate: new Date().toISOString()
    }
  };
};

/**
 * Get AI explanation for an application
 */
export const getApplicationExplanation = async (applicationId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/applications/explanation/${applicationId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Failed to fetch explanation');
    }

    // Backend returns: { application_id, explanation: {...} }
    return {
      success: true,
      data: data.explanation || null
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Failed to fetch explanation'
    };
  }
};

/**
 * Update application status
 */
export const updateApplicationStatus = async (applicationId, status) => {
  // Not yet implemented
  return {
    success: true,
    message: 'Application status updated',
    data: { id: applicationId, status }
  };
};

export default {
  applyForJob,
  getApplications,
  getApplicationById,
  getApplicationExplanation,
  updateApplicationStatus
};
