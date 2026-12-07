import api from './api';

/**
 * Admin Service
 * Backend API calls for admin operations
 */

// ============ RECRUITER MANAGEMENT ============

export const getAllRecruiters = async () => {
  try {
    const response = await api.get('/admin/recruiters');
    return {
      success: true,
      data: response.recruiters,
      total: response.total
    };
  } catch (error) {
    console.error('Get recruiters error:', error);
    throw new Error(error.response?.data?.detail || 'Failed to fetch recruiters');
  }
};

export const getRecruiterDetails = async (recruiterId) => {
  try {
    const response = await api.get(`/admin/recruiters/${recruiterId}`);
    return {
      success: true,
      data: response
    };
  } catch (error) {
    console.error('Get recruiter details error:', error);
    throw new Error(error.response?.data?.detail || 'Failed to fetch recruiter details');
  }
};

export const deleteRecruiter = async (recruiterId) => {
  try {
    const response = await api.delete(`/admin/recruiters/${recruiterId}`);
    return {
      success: true,
      message: response.message
    };
  } catch (error) {
    console.error('Delete recruiter error:', error);
    throw new Error(error.response?.data?.detail || 'Failed to delete recruiter');
  }
};

// ============ CANDIDATE MANAGEMENT ============

export const getAllCandidates = async () => {
  try {
    const response = await api.get('/admin/candidates');
    return {
      success: true,
      data: response.candidates,
      total: response.total
    };
  } catch (error) {
    console.error('Get candidates error:', error);
    throw new Error(error.response?.data?.detail || 'Failed to fetch candidates');
  }
};

export const getCandidateDetails = async (candidateId) => {
  try {
    const response = await api.get(`/admin/candidates/${candidateId}`);
    return {
      success: true,
      data: response
    };
  } catch (error) {
    console.error('Get candidate details error:', error);
    throw new Error(error.response?.data?.detail || 'Failed to fetch candidate details');
  }
};

export const deleteCandidate = async (candidateId) => {
  try {
    const response = await api.delete(`/admin/candidates/${candidateId}`);
    return {
      success: true,
      message: response.message
    };
  } catch (error) {
    console.error('Delete candidate error:', error);
    throw new Error(error.response?.data?.detail || 'Failed to delete candidate');
  }
};

// ============ JOB MANAGEMENT ============

export const getAllJobs = async () => {
  try {
    const response = await api.get('/admin/jobs');
    return {
      success: true,
      data: response.jobs,
      total: response.total
    };
  } catch (error) {
    console.error('Get jobs error:', error);
    throw new Error(error.response?.data?.detail || 'Failed to fetch jobs');
  }
};

export const getJobDetails = async (jobId) => {
  try {
    const response = await api.get(`/admin/jobs/${jobId}`);
    return {
      success: true,
      data: response
    };
  } catch (error) {
    console.error('Get job details error:', error);
    throw new Error(error.response?.data?.detail || 'Failed to fetch job details');
  }
};

export const deleteJob = async (jobId) => {
  try {
    const response = await api.delete(`/admin/jobs/${jobId}`);
    return {
      success: true,
      message: response.message
    };
  } catch (error) {
    console.error('Delete job error:', error);
    throw new Error(error.response?.data?.detail || 'Failed to delete job');
  }
};
