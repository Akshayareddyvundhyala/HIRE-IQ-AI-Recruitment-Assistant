/**
 * Interview Service
 * API calls for interview scheduling and management
 * Currently using mock data - will be replaced with real API calls
 */

// Mock delay helper
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Get all interviews
 */
export const getInterviews = async (filters = {}) => {
  await delay(500);
  return {
    success: true,
    data: [] // Placeholder
  };
};

/**
 * Schedule new interview
 */
export const scheduleInterview = async (interviewData) => {
  await delay(600);
  return {
    success: true,
    message: 'Interview scheduled successfully',
    data: {
      id: Date.now(),
      ...interviewData,
      createdAt: new Date().toISOString()
    }
  };
};

/**
 * Update interview
 */
export const updateInterview = async (interviewId, updates) => {
  await delay(500);
  return {
    success: true,
    message: 'Interview updated successfully',
    data: { id: interviewId, ...updates }
  };
};

/**
 * Cancel interview
 */
export const cancelInterview = async (interviewId) => {
  await delay(400);
  return {
    success: true,
    message: 'Interview cancelled successfully'
  };
};

/**
 * Get interview feedback
 */
export const getInterviewFeedback = async (interviewId) => {
  await delay(300);
  return {
    success: true,
    data: {
      interviewId,
      feedback: '',
      rating: 0
    }
  };
};

/**
 * Submit interview feedback
 */
export const submitInterviewFeedback = async (interviewId, feedbackData) => {
  await delay(500);
  return {
    success: true,
    message: 'Feedback submitted successfully',
    data: feedbackData
  };
};

export default {
  getInterviews,
  scheduleInterview,
  updateInterview,
  cancelInterview,
  getInterviewFeedback,
  submitInterviewFeedback
};
