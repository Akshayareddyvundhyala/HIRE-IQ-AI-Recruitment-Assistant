/**
 * Resume Service
 * Real resume upload and analysis API calls to FastAPI backend
 */

const API_BASE_URL = 'http://127.0.0.1:8000/api';

/**
 * Upload resume file
 */
export const uploadResume = async (file, userId) => {
  try {
    if (!file) {
      throw new Error('No file provided');
    }

    // Client-side file validation
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    
    if (!allowedTypes.includes(file.type)) {
      throw new Error('Invalid file type. Only PDF and Word documents are allowed.');
    }

    if (file.size > 5 * 1024 * 1024) {
      throw new Error('File size exceeds 5MB limit');
    }

    // Get user ID from localStorage if not provided
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const finalUserId = userId || user.id;

    if (!finalUserId) {
      throw new Error('User not authenticated');
    }

    // Create FormData for file upload
    const formData = new FormData();
    formData.append('file', file);

    // Upload to backend
    const response = await fetch(`${API_BASE_URL}/resumes/upload?user_id=${finalUserId}`, {
      method: 'POST',
      body: formData
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Upload failed');
    }

    // Backend returns: { message, resume_id, filename, file_path }
    return {
      success: true,
      data: {
        id: data.resume_id,
        fileName: data.filename,
        filePath: data.file_path,
        uploadDate: new Date().toISOString()
      },
      message: data.message || 'Resume uploaded successfully'
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Upload failed'
    };
  }
};

/**
 * Analyze resume against job description
 */
export const analyzeResume = async (resumeId, jobDescription) => {
  try {
    const response = await fetch(`${API_BASE_URL}/resumes/${resumeId}/analyze?job_description=${encodeURIComponent(jobDescription)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Analysis failed');
    }

    // Backend returns: { resume_id, filename, analysis: { match_score, ats_score, resume_skills, required_skills, missing_skills } }
    return {
      success: true,
      data: {
        resumeId: data.resume_id,
        filename: data.filename,
        analysis: data.analysis
      },
      message: 'Resume analyzed successfully'
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Analysis failed'
    };
  }
};

/**
 * Match resume with specific job
 */
export const matchResumeWithJob = async (resumeId, jobId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/resumes/${resumeId}/match/${jobId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Matching failed');
    }

    // Backend returns: { resume_id, job_id, job_title, candidate_match }
    return {
      success: true,
      data: {
        resumeId: data.resume_id,
        jobId: data.job_id,
        jobTitle: data.job_title,
        match: data.candidate_match
      },
      message: 'Resume matched successfully'
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Matching failed'
    };
  }
};

/**
 * Get recommended jobs based on uploaded resume skills and experience
 */
export const getRecommendedJobs = async (resumeId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/resumes/${resumeId}/recommended-jobs`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Failed to load recommended jobs');
    }

    return {
      success: true,
      data
    };
  } catch (error) {
    throw {
      success: false,
      message: error.message || 'Failed to load recommended jobs'
    };
  }
};
