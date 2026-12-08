/**
 * Candidate Ranking Dummy Data
 * Mock data for Candidates page
 */

// Candidates List
export const candidates = [
  {
    id: 1,
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    jobRole: 'Backend Developer',
    experience: '5 years',
    education: 'Master of Computer Science',
    skills: ['Node.js', 'Python', 'AWS', 'Docker', 'PostgreSQL', 'Redis'],
    aiScore: 95,
    atsScore: 92,
    status: 'Shortlisted',
    appliedDate: '2024-01-15',
    avatar: 'MC'
  },
  {
    id: 2,
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1 (555) 234-5678',
    location: 'New York, NY',
    jobRole: 'Frontend Developer',
    experience: '4 years',
    education: 'Bachelor of Computer Science',
    skills: ['React', 'TypeScript', 'CSS', 'Next.js', 'Redux'],
    aiScore: 92,
    atsScore: 88,
    status: 'Shortlisted',
    appliedDate: '2024-01-14',
    avatar: 'JS'
  },
  {
    id: 3,
    name: 'Jessica Davis',
    email: 'jessica.davis@email.com',
    phone: '+1 (555) 345-6789',
    location: 'Remote',
    jobRole: 'Data Scientist',
    experience: '6 years',
    education: 'PhD in Statistics',
    skills: ['Python', 'ML', 'TensorFlow', 'SQL', 'R', 'Statistics'],
    aiScore: 91,
    atsScore: 90,
    status: 'Shortlisted',
    appliedDate: '2024-01-13',
    avatar: 'JD'
  },
  {
    id: 4,
    name: 'Emily Johnson',
    email: 'emily.j@email.com',
    phone: '+1 (555) 456-7890',
    location: 'Seattle, WA',
    jobRole: 'Full Stack Engineer',
    experience: '3 years',
    education: 'Bachelor of Software Engineering',
    skills: ['React', 'Node.js', 'MongoDB', 'Express', 'JavaScript'],
    aiScore: 88,
    atsScore: 85,
    status: 'Under Review',
    appliedDate: '2024-01-12',
    avatar: 'EJ'
  },
  {
    id: 5,
    name: 'James Wilson',
    email: 'james.w@email.com',
    phone: '+1 (555) 567-8901',
    location: 'Austin, TX',
    jobRole: 'Cloud Architect',
    experience: '7 years',
    education: 'Master of Computer Engineering',
    skills: ['AWS', 'Azure', 'Kubernetes', 'DevOps', 'Terraform'],
    aiScore: 89,
    atsScore: 87,
    status: 'Shortlisted',
    appliedDate: '2024-01-11',
    avatar: 'JW'
  },
  {
    id: 6,
    name: 'Sarah Williams',
    email: 'sarah.w@email.com',
    phone: '+1 (555) 678-9012',
    location: 'Boston, MA',
    jobRole: 'UI/UX Designer',
    experience: '4 years',
    education: 'Bachelor of Design',
    skills: ['Figma', 'Adobe XD', 'UI Design', 'Prototyping', 'UX Research'],
    aiScore: 78,
    atsScore: 82,
    status: 'Pending',
    appliedDate: '2024-01-10',
    avatar: 'SW'
  },
  {
    id: 7,
    name: 'David Brown',
    email: 'david.b@email.com',
    phone: '+1 (555) 789-0123',
    location: 'Chicago, IL',
    jobRole: 'DevOps Engineer',
    experience: '5 years',
    education: 'Bachelor of Computer Science',
    skills: ['Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Jenkins'],
    aiScore: 85,
    atsScore: 88,
    status: 'Shortlisted',
    appliedDate: '2024-01-09',
    avatar: 'DB'
  },
  {
    id: 8,
    name: 'Lisa Anderson',
    email: 'lisa.a@email.com',
    phone: '+1 (555) 890-1234',
    location: 'Denver, CO',
    jobRole: 'QA Engineer',
    experience: '3 years',
    education: 'Bachelor of Information Technology',
    skills: ['Selenium', 'Jest', 'Testing', 'Automation', 'Python'],
    aiScore: 82,
    atsScore: 79,
    status: 'Under Review',
    appliedDate: '2024-01-08',
    avatar: 'LA'
  },
  {
    id: 9,
    name: 'Robert Miller',
    email: 'robert.m@email.com',
    phone: '+1 (555) 901-2345',
    location: 'Portland, OR',
    jobRole: 'Product Manager',
    experience: '6 years',
    education: 'MBA',
    skills: ['Product Strategy', 'Agile', 'Roadmapping', 'Analytics'],
    aiScore: 73,
    atsScore: 75,
    status: 'Rejected',
    appliedDate: '2024-01-07',
    avatar: 'RM'
  },
  {
    id: 10,
    name: 'Maria Garcia',
    email: 'maria.g@email.com',
    phone: '+1 (555) 012-3456',
    location: 'Miami, FL',
    jobRole: 'Mobile Developer',
    experience: '4 years',
    education: 'Bachelor of Computer Science',
    skills: ['React Native', 'iOS', 'Android', 'Swift', 'Kotlin'],
    aiScore: 86,
    atsScore: 84,
    status: 'Pending',
    appliedDate: '2024-01-06',
    avatar: 'MG'
  }
];

// Filter Options
export const statusFilters = ['All', 'Shortlisted', 'Under Review', 'Pending', 'Rejected'];
export const roleFilters = ['All Roles', 'Backend Developer', 'Frontend Developer', 'Full Stack Engineer', 'Data Scientist', 'DevOps Engineer', 'UI/UX Designer'];

// Statistics
export const candidateStats = [
  {
    label: 'Total Candidates',
    value: '356',
    icon: '👥',
    color: '#4F46E5'
  },
  {
    label: 'Shortlisted',
    value: '124',
    icon: '✓',
    color: '#10B981'
  },
  {
    label: 'Under Review',
    value: '67',
    icon: '⏳',
    color: '#F59E0B'
  },
  {
    label: 'Rejected',
    value: '89',
    icon: '✗',
    color: '#EF4444'
  }
];
