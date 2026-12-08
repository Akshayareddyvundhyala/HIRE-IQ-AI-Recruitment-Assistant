/**
 * Dashboard Dummy Data
 * Mock data for Recruiter Dashboard
 */

// Statistics Cards Data
export const statsData = [
  {
    id: 1,
    icon: '👥',
    title: 'Total Candidates',
    value: '356',
    growth: '+12%',
    isPositive: true
  },
  {
    id: 2,
    icon: '✓',
    title: 'Shortlisted',
    value: '124',
    growth: '+8%',
    isPositive: true
  },
  {
    id: 3,
    icon: '⏳',
    title: 'Pending Review',
    value: '67',
    growth: '-5%',
    isPositive: false
  },
  {
    id: 4,
    icon: '✗',
    title: 'Rejected',
    value: '89',
    growth: '+3%',
    isPositive: false
  },
  {
    id: 5,
    icon: '💼',
    title: 'Open Jobs',
    value: '18',
    growth: '+2',
    isPositive: true
  },
  {
    id: 6,
    icon: '🎯',
    title: 'AI Match Accuracy',
    value: '94%',
    growth: '+1.5%',
    isPositive: true
  }
];

// Recent Resume Uploads Data
export const recentResumes = [
  {
    id: 1,
    candidate: 'John Smith',
    jobRole: 'Senior Frontend Developer',
    uploadDate: '2024-01-15',
    atsScore: 92,
    status: 'Shortlisted'
  },
  {
    id: 2,
    candidate: 'Emily Johnson',
    jobRole: 'Full Stack Engineer',
    uploadDate: '2024-01-14',
    atsScore: 88,
    status: 'Under Review'
  },
  {
    id: 3,
    candidate: 'Michael Chen',
    jobRole: 'Backend Developer',
    uploadDate: '2024-01-14',
    atsScore: 95,
    status: 'Shortlisted'
  },
  {
    id: 4,
    candidate: 'Sarah Williams',
    jobRole: 'UI/UX Designer',
    uploadDate: '2024-01-13',
    atsScore: 78,
    status: 'Pending'
  },
  {
    id: 5,
    candidate: 'David Brown',
    jobRole: 'DevOps Engineer',
    uploadDate: '2024-01-13',
    atsScore: 85,
    status: 'Shortlisted'
  },
  {
    id: 6,
    candidate: 'Jessica Davis',
    jobRole: 'Data Scientist',
    uploadDate: '2024-01-12',
    atsScore: 91,
    status: 'Shortlisted'
  },
  {
    id: 7,
    candidate: 'Robert Miller',
    jobRole: 'Product Manager',
    uploadDate: '2024-01-12',
    atsScore: 73,
    status: 'Rejected'
  },
  {
    id: 8,
    candidate: 'Lisa Anderson',
    jobRole: 'QA Engineer',
    uploadDate: '2024-01-11',
    atsScore: 82,
    status: 'Under Review'
  },
  {
    id: 9,
    candidate: 'James Wilson',
    jobRole: 'Cloud Architect',
    uploadDate: '2024-01-11',
    atsScore: 89,
    status: 'Shortlisted'
  },
  {
    id: 10,
    candidate: 'Maria Garcia',
    jobRole: 'Mobile Developer',
    uploadDate: '2024-01-10',
    atsScore: 86,
    status: 'Pending'
  }
];

// Top Performing Candidates Data
export const topCandidates = [
  {
    id: 1,
    name: 'Michael Chen',
    jobRole: 'Backend Developer',
    experience: '5 years',
    skills: ['Node.js', 'Python', 'AWS', 'Docker'],
    matchScore: 95,
    avatar: 'MC'
  },
  {
    id: 2,
    name: 'John Smith',
    jobRole: 'Frontend Developer',
    experience: '4 years',
    skills: ['React', 'TypeScript', 'CSS', 'Next.js'],
    matchScore: 92,
    avatar: 'JS'
  },
  {
    id: 3,
    name: 'Jessica Davis',
    jobRole: 'Data Scientist',
    experience: '6 years',
    skills: ['Python', 'ML', 'TensorFlow', 'SQL'],
    matchScore: 91,
    avatar: 'JD'
  },
  {
    id: 4,
    name: 'James Wilson',
    jobRole: 'Cloud Architect',
    experience: '7 years',
    skills: ['AWS', 'Azure', 'Kubernetes', 'DevOps'],
    matchScore: 89,
    avatar: 'JW'
  }
];

// Latest Job Openings Data
export const jobOpenings = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    location: 'San Francisco, CA',
    applicants: 45,
    postedDate: '2024-01-10',
    status: 'Active'
  },
  {
    id: 2,
    title: 'Full Stack Engineer',
    location: 'New York, NY',
    applicants: 38,
    postedDate: '2024-01-08',
    status: 'Active'
  },
  {
    id: 3,
    title: 'Data Scientist',
    location: 'Remote',
    applicants: 52,
    postedDate: '2024-01-05',
    status: 'Active'
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    location: 'Austin, TX',
    applicants: 29,
    postedDate: '2024-01-03',
    status: 'Active'
  },
  {
    id: 5,
    title: 'UI/UX Designer',
    location: 'Seattle, WA',
    applicants: 41,
    postedDate: '2024-01-01',
    status: 'Closed'
  }
];

// Hiring Pipeline Data
export const hiringPipeline = [
  { stage: 'Applied', count: 356, percentage: 100 },
  { stage: 'Screened', count: 198, percentage: 56 },
  { stage: 'Interview', count: 87, percentage: 24 },
  { stage: 'Selected', count: 34, percentage: 10 },
  { stage: 'Hired', count: 12, percentage: 3 }
];

// Recent Activity/Notifications Data
export const recentActivity = [
  {
    id: 1,
    type: 'upload',
    message: 'Resume uploaded: Michael Chen',
    time: '5 minutes ago',
    icon: '📄'
  },
  {
    id: 2,
    type: 'shortlist',
    message: 'Candidate shortlisted: John Smith',
    time: '15 minutes ago',
    icon: '✓'
  },
  {
    id: 3,
    type: 'job',
    message: 'New job created: Senior Frontend Developer',
    time: '1 hour ago',
    icon: '💼'
  },
  {
    id: 4,
    type: 'interview',
    message: 'Interview scheduled: Jessica Davis',
    time: '2 hours ago',
    icon: '📅'
  },
  {
    id: 5,
    type: 'upload',
    message: 'Resume uploaded: Sarah Williams',
    time: '3 hours ago',
    icon: '📄'
  },
  {
    id: 6,
    type: 'shortlist',
    message: 'Candidate shortlisted: David Brown',
    time: '4 hours ago',
    icon: '✓'
  }
];
