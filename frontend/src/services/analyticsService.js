/**
 * Analytics Service
 * Real backend API calls for analytics
 */

import api from './api';

/**
 * Get analytics overview dashboard data
 */
export const getAnalyticsOverview = async () => {
  try {
    const data = await api.get('/analytics/dashboard');
    return {
      success: true,
      data
    };
  } catch (error) {
    console.error('Error fetching analytics overview:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

export default {
  getAnalyticsOverview
};
