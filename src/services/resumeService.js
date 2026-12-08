/**
 * Resume Service
 * Mock resume upload and analysis API calls
 */

import { recentResumes } from '../data/uploadResumeData';

const API_DELAY = 2000;

/**
 * Upload resume file
 */
export const uploadResume = (file, jobRole) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!file) {
        reject({
          success: false,
          message: 'No file provided'
        });
        return;
      }

      // Simulate file validation
      const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      
      if (!allowedTypes.includes(file.type)) {
        reject({
          success: false,
          message: 'Invalid file type. Only PDF and Word documents are allowed.'
        });
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        reject({
          success: false,
          message: 'File size exceeds 5MB limit'
        });
        return;
      }

      // Simulate resume analysis
      const mockResult = {
        id: Date.now(),
        fileName: file.name,
        fileSize: file.size,
        uploadDate: new Date().toISOString(),
        jobRole: jobRole || 'Not specified',
        candidate: 'Extracted Name',
        atsScore: Math.floor(Math.random() * 30) + 70,
        aiScore: Math.floor(Math.random() * 30) + 70,
        status: 'Under Review',
        skills: ['React', 'JavaScript', 'Node.js', 'Python', 'AWS'],
        experience: `${Math.floor(Math.random() * 8) + 2} years`,
        education: 'Bachelor of Computer Science',
        matchedKeywords: 15,
        totalKeywords: 20,
        suggestions: [
          'Add more project descriptions',
          'Include specific achievements with metrics',
          'Optimize keywords for better ATS score'
        ]
      };

      resolve({
        success: true,
        data: mockResult,
        message: 'Resume uploaded and analyzed successfully'
      });
    }, API_DELAY);
  });
};

/**
 * Get all uploaded resumes
 */
export const getResumes = (filters = {}) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let results = [...recentResumes];

      // Apply filters
      if (filters.status) {
        results = results.filter(r => r.status.toLowerCase() === filters.status.toLowerCase());
      }
      
      if (filters.jobRole) {
        results = results.filter(r => r.jobRole.toLowerCase().includes(filters.jobRole.toLowerCase()));
      }

      if (filters.minScore) {
        results = results.filter(r => r.atsScore >= filters.minScore);
      }

      resolve({
        success: true,
        data: results,
        total: results.length
      });
    }, 800);
  });
};

/**
 * Get resume by ID
 */
export const getResumeById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const resume = recentResumes.find(r => r.id === parseInt(id));
      
      if (resume) {
        resolve({
          success: true,
          data: resume
        });
      } else {
        reject({
          success: false,
          message: 'Resume not found'
        });
      }
    }, 600);
  });
};

/**
 * Update resume status
 */
export const updateResumeStatus = (id, status) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: { id, status },
        message: 'Resume status updated successfully'
      });
    }, 500);
  });
};

/**
 * Delete resume
 */
export const deleteResume = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Resume deleted successfully'
      });
    }, 500);
  });
};
