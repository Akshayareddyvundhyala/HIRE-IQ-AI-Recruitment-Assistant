/**
 * Resume Analysis Dummy Data
 * Mock data for Resume Analysis page
 */

// Overall Resume Scores
export const overallScores = [
  {
    id: 1,
    icon: '🎯',
    title: 'Overall Resume Score',
    score: 92,
    description: 'Excellent resume quality',
    color: '#10B981'
  },
  {
    id: 2,
    icon: '✓',
    title: 'ATS Compatibility',
    score: 95,
    description: 'Highly ATS-friendly',
    color: '#06B6D4'
  },
  {
    id: 3,
    icon: '💼',
    title: 'Skill Match',
    score: 89,
    description: 'Strong skill alignment',
    color: '#4F46E5'
  },
  {
    id: 4,
    icon: '📊',
    title: 'Experience Match',
    score: 87,
    description: 'Good experience fit',
    color: '#7C3AED'
  },
  {
    id: 5,
    icon: '🎓',
    title: 'Education Match',
    score: 90,
    description: 'Excellent education fit',
    color: '#F59E0B'
  }
];

// Candidate Information
export const candidateInfo = {
  name: 'Michael Chen',
  email: 'michael.chen@email.com',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  experience: '5 years',
  education: 'Master of Computer Science',
  currentRole: 'Senior Backend Developer',
  expectedRole: 'Full Stack Engineer',
  status: 'Under Review'
};

// Skills Analysis
export const skills = [
  { name: 'JavaScript', level: 'expert' },
  { name: 'React', level: 'expert' },
  { name: 'Node.js', level: 'expert' },
  { name: 'Express', level: 'advanced' },
  { name: 'MongoDB', level: 'advanced' },
  { name: 'HTML', level: 'expert' },
  { name: 'CSS', level: 'expert' },
  { name: 'Git', level: 'advanced' },
  { name: 'REST API', level: 'expert' },
  { name: 'JWT', level: 'advanced' },
  { name: 'Python', level: 'intermediate' },
  { name: 'SQL', level: 'advanced' }
];

// Experience Timeline
export const experience = [
  {
    id: 1,
    company: 'Tech Corp Inc.',
    position: 'Senior Backend Developer',
    duration: '2021 - Present',
    responsibilities: [
      'Led development of microservices architecture serving 1M+ users',
      'Reduced API response time by 40% through optimization',
      'Mentored junior developers and conducted code reviews',
      'Implemented CI/CD pipeline using Jenkins and Docker'
    ]
  },
  {
    id: 2,
    company: 'StartupX',
    position: 'Full Stack Developer',
    duration: '2019 - 2021',
    responsibilities: [
      'Built and maintained React-based admin dashboard',
      'Developed RESTful APIs using Node.js and Express',
      'Integrated third-party payment gateways',
      'Collaborated with UI/UX team for responsive design'
    ]
  },
  {
    id: 3,
    company: 'Digital Solutions Ltd.',
    position: 'Junior Developer',
    duration: '2018 - 2019',
    responsibilities: [
      'Developed web applications using MERN stack',
      'Fixed bugs and implemented new features',
      'Participated in agile development process',
      'Created technical documentation'
    ]
  }
];

// Education
export const education = [
  {
    id: 1,
    degree: 'Master of Computer Science',
    college: 'Stanford University',
    university: 'Stanford University',
    year: '2018',
    cgpa: '3.8/4.0'
  },
  {
    id: 2,
    degree: 'Bachelor of Technology in Computer Engineering',
    college: 'MIT',
    university: 'Massachusetts Institute of Technology',
    year: '2016',
    cgpa: '3.6/4.0'
  }
];

// Projects
export const projects = [
  {
    id: 1,
    name: 'E-Commerce Platform',
    description: 'Built a full-stack e-commerce platform with payment integration, user authentication, and admin dashboard.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
    github: 'github.com/michaelchen/ecommerce',
    demo: 'ecommerce-demo.com'
  },
  {
    id: 2,
    name: 'Real-Time Chat Application',
    description: 'Developed a real-time chat app with Socket.io, supporting group chats, file sharing, and video calls.',
    technologies: ['React', 'Socket.io', 'Express', 'WebRTC'],
    github: 'github.com/michaelchen/chat-app',
    demo: 'chat-demo.com'
  },
  {
    id: 3,
    name: 'AI Task Manager',
    description: 'Created an AI-powered task management system with natural language processing for task creation.',
    technologies: ['React', 'Python', 'TensorFlow', 'PostgreSQL'],
    github: 'github.com/michaelchen/ai-tasks',
    demo: 'ai-tasks-demo.com'
  }
];

// Certificates
export const certificates = [
  {
    id: 1,
    name: 'AWS Certified Solutions Architect',
    issuedBy: 'Amazon Web Services',
    year: '2023'
  },
  {
    id: 2,
    name: 'MongoDB Certified Developer',
    issuedBy: 'MongoDB University',
    year: '2022'
  },
  {
    id: 3,
    name: 'React Professional Certificate',
    issuedBy: 'Meta',
    year: '2021'
  }
];

// Strengths
export const strengths = [
  'Excellent React and modern JavaScript knowledge',
  'Strong backend development skills with Node.js',
  'Good project experience with real-world applications',
  'Clear and well-formatted resume',
  'Strong educational background from top universities',
  'Active on GitHub with multiple projects',
  'Good mix of frontend and backend skills',
  'Experience with microservices architecture'
];

// Weaknesses
export const weaknesses = [
  'Limited cloud deployment experience',
  'No DevOps certification mentioned',
  'Could add more measurable achievements',
  'Resume slightly exceeds 2 pages',
  'Missing some modern tools like Docker/Kubernetes',
  'Limited mobile app development experience'
];

// Missing Skills
export const missingSkills = [
  'Docker',
  'Kubernetes',
  'AWS',
  'CI/CD',
  'Redis',
  'GraphQL',
  'TypeScript',
  'Terraform'
];

// AI Suggestions
export const aiSuggestions = [
  {
    id: 1,
    icon: '💡',
    title: 'Add Measurable Achievements',
    description: 'Include specific metrics and numbers to quantify your impact (e.g., "Improved performance by 40%").'
  },
  {
    id: 2,
    icon: '🔗',
    title: 'Include Portfolio Links',
    description: 'Add direct links to your GitHub profile and live project demos for better visibility.'
  },
  {
    id: 3,
    icon: '🎯',
    title: 'Highlight Leadership',
    description: 'Emphasize team leadership and mentoring experience more prominently.'
  },
  {
    id: 4,
    icon: '📝',
    title: 'Improve Project Descriptions',
    description: 'Expand on the business impact and technical challenges of your projects.'
  },
  {
    id: 5,
    icon: '✓',
    title: 'Use ATS Keywords',
    description: 'Incorporate more industry-standard keywords that match job descriptions.'
  },
  {
    id: 6,
    icon: '🏆',
    title: 'Add Achievements Section',
    description: 'Create a dedicated section for awards, recognitions, and major accomplishments.'
  }
];
