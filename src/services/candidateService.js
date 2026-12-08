/**
 * Candidate Service
 * Mock candidate API calls
 */

import { topCandidates } from '../data/dashboardData';
import { candidatesData } from '../data/candidateRankingData';

const API_DELAY = 1000;

/**
 * Get all candidates
 */
export const getCandidates = (filters = {}) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let results = [...candidatesData];

      // Apply filters
      if (filters.status) {
        results = results.filter(c => c.status.toLowerCase() === filters.status.toLowerCase());
      }
      
      if (filters.jobRole) {
        results = results.filter(c => c.jobRole.toLowerCase().includes(filters.jobRole.toLowerCase()));
      }

      if (filters.minScore) {
        results = results.filter(c => c.aiScore >= filters.minScore);
      }

      if (filters.search) {
        const search = filters.search.toLowerCase();
        results = results.filter(c => 
          c.name.toLowerCase().includes(search) ||
          c.jobRole.toLowerCase().includes(search) ||
          c.skills.some(s => s.toLowerCase().includes(search))
        );
      }

      // Sort by score by default
      results.sort((a, b) => b.aiScore - a.aiScore);

      resolve({
        success: true,
        data: results,
        total: results.length
      });
    }, API_DELAY);
  });
};

/**
 * Get candidate by ID
 */
export const getCandidateById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const candidate = candidatesData.find(c => c.id === parseInt(id));
      
      if (candidate) {
        // Add more detailed information
        const detailedCandidate = {
          ...candidate,
          email: `${candidate.name.toLowerCase().replace(' ', '.')}@email.com`,
          phone: '+1 (555) 123-4567',
          location: 'San Francisco, CA',
          linkedIn: `linkedin.com/in/${candidate.name.toLowerCase().replace(' ', '-')}`,
          github: `github.com/${candidate.name.toLowerCase().replace(' ', '')}`,
          portfolio: `${candidate.name.toLowerCase().replace(' ', '')}.com`,
          summary: 'Experienced software developer with a passion for building scalable applications and leading development teams.',
          education: [
            {
              degree: 'Bachelor of Computer Science',
              institution: 'Stanford University',
              year: '2015-2019',
              gpa: '3.8/4.0'
            }
          ],
          experience: [
            {
              position: candidate.jobRole,
              company: 'Tech Company Inc.',
              duration: '2019 - Present',
              description: 'Led development of key features and mentored junior developers'
            }
          ],
          projects: [
            {
              name: 'E-commerce Platform',
              description: 'Built a full-stack e-commerce solution',
              technologies: candidate.skills.slice(0, 3)
            }
          ],
          certifications: [
            'AWS Certified Solutions Architect',
            'Professional Scrum Master'
          ]
        };
        
        resolve({
          success: true,
          data: detailedCandidate
        });
      } else {
        reject({
          success: false,
          message: 'Candidate not found'
        });
      }
    }, 800);
  });
};

/**
 * Get top performing candidates
 */
export const getTopCandidates = (limit = 6) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const results = topCandidates.slice(0, limit);
      
      resolve({
        success: true,
        data: results
      });
    }, 600);
  });
};

/**
 * Update candidate status
 */
export const updateCandidateStatus = (id, status) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: { id, status },
        message: `Candidate status updated to ${status}`
      });
    }, 500);
  });
};

/**
 * Shortlist candidate
 */
export const shortlistCandidate = (id) => {
  return updateCandidateStatus(id, 'Shortlisted');
};

/**
 * Reject candidate
 */
export const rejectCandidate = (id) => {
  return updateCandidateStatus(id, 'Rejected');
};

/**
 * Schedule interview
 */
export const scheduleInterview = (candidateId, interviewData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: {
          candidateId,
          ...interviewData,
          id: Date.now()
        },
        message: 'Interview scheduled successfully'
      });
    }, 800);
  });
};
