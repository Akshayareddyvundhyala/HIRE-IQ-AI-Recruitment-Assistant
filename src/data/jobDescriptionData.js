/**
 * Job Description Dummy Data
 * Mock data for Job Descriptions page
 */

// Job Listings
export const jobListings = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    type: 'Full-time',
    experience: '5+ years',
    salary: '$120k - $160k',
    postedDate: '2024-01-10',
    applicants: 45,
    status: 'Active',
    description: 'We are looking for an experienced Frontend Developer to join our dynamic team. You will be responsible for building responsive web applications using modern JavaScript frameworks and ensuring optimal user experience.',
    requirements: [
      'Expert knowledge of React.js and modern JavaScript (ES6+)',
      '5+ years of frontend development experience',
      'Strong understanding of responsive design and CSS',
      'Experience with state management (Redux, Context API)',
      'Excellent problem-solving and communication skills'
    ],
    responsibilities: [
      'Develop and maintain web applications using React',
      'Collaborate with designers and backend developers',
      'Write clean, maintainable, and testable code',
      'Optimize applications for maximum speed and scalability',
      'Participate in code reviews and technical discussions'
    ],
    skills: ['React', 'JavaScript', 'TypeScript', 'CSS', 'Redux', 'Next.js']
  },
  {
    id: 2,
    title: 'Full Stack Engineer',
    department: 'Engineering',
    location: 'New York, NY',
    type: 'Full-time',
    experience: '3-5 years',
    salary: '$100k - $140k',
    postedDate: '2024-01-08',
    applicants: 38,
    status: 'Active',
    description: 'Join our growing team as a Full Stack Engineer and work on cutting-edge projects that impact millions of users.',
    requirements: [
      'Proficiency in React and Node.js',
      '3+ years of full-stack development experience',
      'Experience with MongoDB or PostgreSQL',
      'Knowledge of RESTful APIs and microservices',
      'Strong communication and teamwork skills'
    ],
    responsibilities: [
      'Build and maintain full-stack applications',
      'Design and implement RESTful APIs',
      'Work with databases and optimize queries',
      'Ensure application security and performance',
      'Mentor junior developers'
    ],
    skills: ['React', 'Node.js', 'Express', 'MongoDB', 'REST API', 'Git']
  },
  {
    id: 3,
    title: 'Data Scientist',
    department: 'Data & AI',
    location: 'Remote',
    type: 'Full-time',
    experience: '4+ years',
    salary: '$130k - $170k',
    postedDate: '2024-01-05',
    applicants: 52,
    status: 'Active',
    description: 'Seeking a talented Data Scientist to drive insights and build machine learning models that power our AI features.',
    requirements: [
      'Advanced degree in Computer Science, Statistics, or related field',
      'Strong Python and SQL skills',
      'Experience with ML frameworks (TensorFlow, PyTorch)',
      'Statistical analysis and data visualization expertise',
      'Excellent analytical and problem-solving skills'
    ],
    responsibilities: [
      'Develop and deploy machine learning models',
      'Analyze large datasets to extract insights',
      'Create data visualizations and reports',
      'Collaborate with product and engineering teams',
      'Stay updated with latest AI/ML technologies'
    ],
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL', 'Statistics']
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    department: 'Infrastructure',
    location: 'Austin, TX',
    type: 'Full-time',
    experience: '3+ years',
    salary: '$110k - $150k',
    postedDate: '2024-01-03',
    applicants: 29,
    status: 'Active',
    description: 'Looking for a DevOps Engineer to manage our cloud infrastructure and implement CI/CD pipelines.',
    requirements: [
      'Experience with AWS/Azure/GCP',
      'Strong knowledge of Docker and Kubernetes',
      'CI/CD pipeline expertise',
      'Infrastructure as Code (Terraform, CloudFormation)',
      'Monitoring and logging tools experience'
    ],
    responsibilities: [
      'Manage and optimize cloud infrastructure',
      'Implement and maintain CI/CD pipelines',
      'Monitor system performance and reliability',
      'Automate deployment processes',
      'Ensure security and compliance'
    ],
    skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Linux']
  },
  {
    id: 5,
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Seattle, WA',
    type: 'Full-time',
    experience: '2-4 years',
    salary: '$90k - $120k',
    postedDate: '2024-01-01',
    applicants: 41,
    status: 'Closed',
    description: 'Creative UI/UX Designer needed to create beautiful and intuitive user interfaces for our products.',
    requirements: [
      'Portfolio showcasing UI/UX work',
      'Proficiency in Figma, Adobe XD, or Sketch',
      'User research and usability testing experience',
      'Understanding of design systems',
      'Excellent visual design and typography skills'
    ],
    responsibilities: [
      'Design user interfaces for web and mobile',
      'Conduct user research and usability testing',
      'Create wireframes, prototypes, and mockups',
      'Collaborate with developers and product managers',
      'Maintain and evolve design systems'
    ],
    skills: ['Figma', 'Adobe XD', 'UI Design', 'UX Research', 'Prototyping']
  },
  {
    id: 6,
    title: 'Backend Developer',
    department: 'Engineering',
    location: 'Boston, MA',
    type: 'Contract',
    experience: '4+ years',
    salary: '$115k - $145k',
    postedDate: '2023-12-28',
    applicants: 33,
    status: 'Active',
    description: 'Backend Developer to build scalable microservices and APIs for our platform.',
    requirements: [
      'Strong Python or Node.js expertise',
      'Microservices architecture experience',
      'Database design and optimization skills',
      'API development and documentation',
      'Code review and mentoring experience'
    ],
    responsibilities: [
      'Develop and maintain backend services',
      'Design and optimize database schemas',
      'Build RESTful and GraphQL APIs',
      'Implement security best practices',
      'Write technical documentation'
    ],
    skills: ['Python', 'Node.js', 'PostgreSQL', 'Redis', 'Microservices']
  }
];

// Job Categories with counts
export const jobCategories = [
  { name: 'All', count: jobListings.length },
  { name: 'Engineering', count: 4 },
  { name: 'Design', count: 1 },
  { name: 'Data & AI', count: 1 },
  { name: 'Infrastructure', count: 1 }
];

// Job Statistics
export const jobStats = [
  {
    label: 'Total Jobs',
    value: '18',
    icon: '💼',
    color: '#4F46E5'
  },
  {
    label: 'Active',
    value: '15',
    icon: '✓',
    color: '#10B981'
  },
  {
    label: 'Closed',
    value: '3',
    icon: '✗',
    color: '#EF4444'
  },
  {
    label: 'Applicants',
    value: '238',
    icon: '👥',
    color: '#06B6D4'
  }
];

