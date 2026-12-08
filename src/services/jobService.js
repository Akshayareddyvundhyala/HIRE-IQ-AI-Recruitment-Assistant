/**
 * Job Service
 * Mock job description API calls
 */

import { jobDescriptions } from '../data/jobDescriptionData';

const API_DELAY = 1000;

/**
 * Get all jobs
 */
export const getJobs = (filters = {}) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let results = [...jobDescriptions];

      // Apply filters
      if (filters.status) {
        results = results.filter(j => j.status.toLowerCase() === filters.status.toLowerCase());
      }
      
      if (filters.type) {
        results = results.filter(j => j.type.toLowerCase() === filters.type.toLowerCase());
      }

      if (filters.location) {
        results = results.filter(j => j.location.toLowerCase().includes(filters.location.toLowerCase()));
      }

      if (filters.search) {
        const search = filters.search.toLowerCase();
        results = results.filter(j => 
          j.title.toLowerCase().includes(search) ||
          j.department.toLowerCase().includes(search) ||
          j.requiredSkills.some(s => s.toLowerCase().includes(search))
        );
      }

      resolve({
        success: true,
        data: results,
        total: results.length
      });
    }, API_DELAY);
  });
};

/**
 * Get job by ID
 */
export const getJobById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const job = jobDescriptions.find(j => j.id === parseInt(id));
      
      if (job) {
        resolve({
          success: true,
          data: job
        });
      } else {
        reject({
          success: false,
          message: 'Job not found'
        });
      }
    }, 600);
  });
};

/**
 * Create new job
 */
export const createJob = (jobData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newJob = {
        id: Date.now(),
        ...jobData,
        postedDate: new Date().toISOString(),
        applicants: 0,
        status: 'Active'
      };
      
      resolve({
        success: true,
        data: newJob,
        message: 'Job created successfully'
      });
    }, 1200);
  });
};

/**
 * Update job
 */
export const updateJob = (id, jobData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: { id, ...jobData },
        message: 'Job updated successfully'
      });
    }, 1000);
  });
};

/**
 * Delete job
 */
export const deleteJob = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Job deleted successfully'
      });
    }, 500);
  });
};

/**
 * Update job status
 */
export const updateJobStatus = (id, status) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: { id, status },
        message: `Job status updated to ${status}`
      });
    }, 500);
  });
};

/**
 * Get job applicants
 */
export const getJobApplicants = (jobId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Mock applicants data
      const applicants = [
        {
          id: 1,
          name: 'Sarah Mitchell',
          appliedDate: '2024-01-15',
          status: 'Under Review',
          score: 92
        },
        {
          id: 2,
          name: 'Michael Johnson',
          appliedDate: '2024-01-14',
          status: 'Shortlisted',
          score: 88
        }
      ];
      
      resolve({
        success: true,
        data: applicants,
        total: applicants.length
      });
    }, 800);
  });
};
