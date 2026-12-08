/**
 * Upload Resume Dummy Data
 * Mock data for Upload Resume page
 */

// Recent Uploads Data
export const recentUploads = [
  {
    id: 1,
    candidate: 'Michael Chen',
    role: 'Backend Developer',
    uploadDate: '2024-01-15',
    status: 'Analyzed'
  },
  {
    id: 2,
    candidate: 'Sarah Williams',
    role: 'UI/UX Designer',
    uploadDate: '2024-01-14',
    status: 'Processing'
  },
  {
    id: 3,
    candidate: 'John Smith',
    role: 'Frontend Developer',
    uploadDate: '2024-01-13',
    status: 'Analyzed'
  },
  {
    id: 4,
    candidate: 'Emily Johnson',
    role: 'Full Stack Engineer',
    uploadDate: '2024-01-12',
    status: 'Analyzed'
  },
  {
    id: 5,
    candidate: 'David Brown',
    role: 'DevOps Engineer',
    uploadDate: '2024-01-11',
    status: 'Analyzed'
  }
];

// Upload Tips
export const uploadTips = [
  {
    icon: '✓',
    tip: 'Upload clear PDF files'
  },
  {
    icon: '✓',
    tip: 'Keep resume under 2 pages'
  },
  {
    icon: '✓',
    tip: 'Include relevant skills'
  },
  {
    icon: '✓',
    tip: 'Mention specific projects'
  },
  {
    icon: '✓',
    tip: 'Update contact details'
  },
  {
    icon: '✓',
    tip: 'Use standard fonts'
  }
];

// Dummy Resume Preview Data (shown after upload)
export const dummyResumeData = {
  candidateName: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+1 (555) 987-6543',
  experience: '4 years',
  education: 'Bachelor of Computer Science',
  skills: ['React', 'JavaScript', 'Node.js', 'Python', 'SQL', 'Git'],
  resumeStatus: 'Ready for Analysis'
};
