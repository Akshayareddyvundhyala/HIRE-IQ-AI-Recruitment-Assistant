/**
 * Analytics Service
 * Mock analytics API calls
 */

import {
  analyticsOverview,
  applicationsByMonth,
  topSkills,
  applicationsBySource,
  hiringFunnel
} from '../data/analyticsData';

const API_DELAY = 1200;

/**
 * Get analytics overview
 */
export const getAnalyticsOverview = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: analyticsOverview
      });
    }, API_DELAY);
  });
};

/**
 * Get applications by month
 */
export const getApplicationsByMonth = (months = 6) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data = applicationsByMonth.slice(-months);
      
      resolve({
        success: true,
        data
      });
    }, 800);
  });
};

/**
 * Get top skills
 */
export const getTopSkills = (limit = 10) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data = topSkills.slice(0, limit);
      
      resolve({
        success: true,
        data
      });
    }, 600);
  });
};

/**
 * Get applications by source
 */
export const getApplicationsBySource = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: applicationsBySource
      });
    }, 600);
  });
};

/**
 * Get hiring funnel data
 */
export const getHiringFunnel = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: hiringFunnel
      });
    }, 600);
  });
};

/**
 * Get analytics by date range
 */
export const getAnalyticsByDateRange = (startDate, endDate) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Filter data by date range (mock implementation)
      const data = {
        overview: analyticsOverview,
        applications: applicationsByMonth,
        dateRange: { startDate, endDate }
      };
      
      resolve({
        success: true,
        data
      });
    }, 1000);
  });
};

/**
 * Export analytics report
 */
export const exportAnalyticsReport = (format = 'pdf') => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: {
          format,
          fileName: `analytics_report_${Date.now()}.${format}`,
          downloadUrl: '#'
        },
        message: `Report exported as ${format.toUpperCase()}`
      });
    }, 2000);
  });
};
