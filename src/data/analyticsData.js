/**
 * Analytics Mock Data
 */

export const analyticsOverview = {
  totalApplications: 1245,
  totalCandidates: 892,
  activeJobs: 24,
  hiredCandidates: 156,
  applicationTrend: '+12.5%',
  candidateTrend: '+8.3%',
  jobTrend: '+3',
  hiredTrend: '+18.2%'
};

export const applicationsByMonth = [
  { month: 'Jan', applications: 85, shortlisted: 32, hired: 12 },
  { month: 'Feb', applications: 102, shortlisted: 41, hired: 15 },
  { month: 'Mar', applications: 95, shortlisted: 38, hired: 14 },
  { month: 'Apr', applications: 118, shortlisted: 45, hired: 18 },
  { month: 'May', applications: 132, shortlisted: 52, hired: 21 },
  { month: 'Jun', applications: 145, shortlisted: 58, hired: 24 }
];

export const topSkills = [
  { skill: 'React', count: 245, percentage: 85 },
  { skill: 'JavaScript', count: 289, percentage: 100 },
  { skill: 'Node.js', count: 198, percentage: 68 },
  { skill: 'Python', count: 176, percentage: 61 },
  { skill: 'TypeScript', count: 167, percentage: 58 },
  { skill: 'AWS', count: 154, percentage: 53 },
  { skill: 'Docker', count: 143, percentage: 49 },
  { skill: 'MongoDB', count: 132, percentage: 46 }
];

export const applicationsBySource = [
  { source: 'LinkedIn', count: 456, percentage: 37 },
  { source: 'Indeed', count: 342, percentage: 27 },
  { source: 'Company Website', count: 278, percentage: 22 },
  { source: 'Referral', count: 169, percentage: 14 }
];

export const hiringFunnel = [
  { stage: 'Applied', count: 1245, percentage: 100 },
  { stage: 'Screening', count: 486, percentage: 39 },
  { stage: 'Interview', count: 234, percentage: 19 },
  { stage: 'Offer', count: 89, percentage: 7 },
  { stage: 'Hired', count: 156, percentage: 13 }
];
