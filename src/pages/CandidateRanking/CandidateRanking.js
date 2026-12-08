import React, { useState } from 'react';
import './CandidateRanking.css';

/**
 * Candidate Ranking Page Component
 * Compare candidates based on AI Resume Analysis and ATS Matching
 */
function CandidateRanking() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    jobRole: 'All',
    experience: 'All',
    skills: 'All',
    education: 'All',
    location: 'All',
    status: 'All',
    minScore: 0
  });
  const [sortBy, setSortBy] = useState('rank');
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [showComparison, setShowComparison] = useState(false);

  // SECTION 1: Summary Cards Data
  const summaryCards = [
    {
      icon: '👥',
      number: '247',
      title: 'Total Candidates',
      description: 'All applications received',
      color: '#4F46E5'
    },
    {
      icon: '✅',
      number: '68',
      title: 'Shortlisted',
      description: 'Qualified candidates',
      color: '#10B981'
    },
    {
      icon: '📅',
      number: '24',
      title: 'Interview Scheduled',
      description: 'Pending interviews',
      color: '#06B6D4'
    },
    {
      icon: '❌',
      number: '89',
      title: 'Rejected',
      description: 'Did not meet criteria',
      color: '#EF4444'
    },
    {
      icon: '📊',
      number: '84.5',
      title: 'Average ATS Score',
      description: 'Overall match rate',
      color: '#F59E0B'
    },
    {
      icon: '🏆',
      number: '98',
      title: 'Highest Match Score',
      description: 'Top candidate rating',
      color: '#8B5CF6'
    }
  ];

  // SECTION 3: Candidate Data (15 realistic candidates)
  const candidatesData = [
    {
      id: 1,
      rank: 1,
      name: 'Sarah Mitchell',
      photo: 'SM',
      appliedRole: 'Senior Full Stack Developer',
      experience: '7 years',
      skills: ['React', 'Node.js', 'AWS', 'MongoDB', 'Docker'],
      atsScore: 98,
      aiMatchScore: 96,
      applicationDate: '2024-01-15',
      status: 'Shortlisted',
      currentRole: 'Full Stack Lead',
      education: "Master's in CS, MIT",
      location: 'San Francisco, CA',
      projects: 5,
      certificates: 3
    },
    {
      id: 2,
      rank: 2,
      name: 'Michael Chen',
      photo: 'MC',
      appliedRole: 'Frontend Developer',
      experience: '5 years',
      skills: ['React', 'TypeScript', 'Next.js', 'Tailwind', 'GraphQL'],
      atsScore: 95,
      aiMatchScore: 94,
      applicationDate: '2024-01-14',
      status: 'Interview',
      currentRole: 'Senior Frontend Dev',
      education: "Bachelor's in CS, Stanford",
      location: 'New York, NY',
      projects: 8,
      certificates: 4
    },
    {
      id: 3,
      rank: 3,
      name: 'Emily Rodriguez',
      photo: 'ER',
      appliedRole: 'DevOps Engineer',
      experience: '6 years',
      skills: ['Kubernetes', 'Docker', 'AWS', 'Jenkins', 'Terraform'],
      atsScore: 93,
      aiMatchScore: 92,
      applicationDate: '2024-01-13',
      status: 'Shortlisted',
      currentRole: 'DevOps Lead',
      education: "Master's in CS, Berkeley",
      location: 'Seattle, WA',
      projects: 6,
      certificates: 5
    },
    {
      id: 4,
      rank: 4,
      name: 'James Wilson',
      photo: 'JW',
      appliedRole: 'Backend Developer',
      experience: '4 years',
      skills: ['Python', 'Django', 'PostgreSQL', 'Redis', 'Docker'],
      atsScore: 91,
      aiMatchScore: 90,
      applicationDate: '2024-01-12',
      status: 'Shortlisted',
      currentRole: 'Backend Developer',
      education: "Bachelor's in SE, CMU",
      location: 'Austin, TX',
      projects: 7,
      certificates: 2
    },
    {
      id: 5,
      rank: 5,
      name: 'Lisa Thompson',
      photo: 'LT',
      appliedRole: 'UI/UX Designer',
      experience: '5 years',
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research', 'Design Systems'],
      atsScore: 89,
      aiMatchScore: 88,
      applicationDate: '2024-01-11',
      status: 'Interview',
      currentRole: 'Senior UX Designer',
      education: "Master's in HCI, Georgia Tech",
      location: 'Los Angeles, CA',
      projects: 12,
      certificates: 3
    },
    {
      id: 6,
      rank: 6,
      name: 'David Park',
      photo: 'DP',
      appliedRole: 'Data Scientist',
      experience: '4 years',
      skills: ['Python', 'TensorFlow', 'Pandas', 'SQL', 'Machine Learning'],
      atsScore: 88,
      aiMatchScore: 87,
      applicationDate: '2024-01-10',
      status: 'Pending',
      currentRole: 'Data Analyst',
      education: "Master's in Data Science, NYU",
      location: 'Boston, MA',
      projects: 4,
      certificates: 4
    },
    {
      id: 7,
      rank: 7,
      name: 'Amanda Foster',
      photo: 'AF',
      appliedRole: 'Product Manager',
      experience: '6 years',
      skills: ['Product Strategy', 'Agile', 'JIRA', 'Analytics', 'User Stories'],
      atsScore: 86,
      aiMatchScore: 85,
      applicationDate: '2024-01-09',
      status: 'Shortlisted',
      currentRole: 'Senior Product Manager',
      education: "MBA, Harvard Business School",
      location: 'San Francisco, CA',
      projects: 10,
      certificates: 2
    },
    {
      id: 8,
      rank: 8,
      name: 'Robert Kim',
      photo: 'RK',
      appliedRole: 'QA Automation Engineer',
      experience: '3 years',
      skills: ['Selenium', 'Cypress', 'Jest', 'API Testing', 'CI/CD'],
      atsScore: 84,
      aiMatchScore: 83,
      applicationDate: '2024-01-08',
      status: 'Pending',
      currentRole: 'QA Engineer',
      education: "Bachelor's in CS, UCLA",
      location: 'San Diego, CA',
      projects: 5,
      certificates: 3
    },
    {
      id: 9,
      rank: 9,
      name: 'Jennifer Lee',
      photo: 'JL',
      appliedRole: 'Mobile Developer',
      experience: '5 years',
      skills: ['React Native', 'Swift', 'Kotlin', 'Firebase', 'iOS'],
      atsScore: 82,
      aiMatchScore: 81,
      applicationDate: '2024-01-07',
      status: 'Interview',
      currentRole: 'Senior Mobile Dev',
      education: "Bachelor's in CS, UT Austin",
      location: 'Austin, TX',
      projects: 9,
      certificates: 2
    },
    {
      id: 10,
      rank: 10,
      name: 'Christopher Davis',
      photo: 'CD',
      appliedRole: 'Security Engineer',
      experience: '7 years',
      skills: ['Cybersecurity', 'Penetration Testing', 'AWS Security', 'SIEM', 'Compliance'],
      atsScore: 80,
      aiMatchScore: 79,
      applicationDate: '2024-01-06',
      status: 'Pending',
      currentRole: 'Security Architect',
      education: "Master's in Cybersecurity, CMU",
      location: 'Washington, DC',
      projects: 4,
      certificates: 6
    },
    {
      id: 11,
      rank: 11,
      name: 'Nicole Martinez',
      photo: 'NM',
      appliedRole: 'Frontend Developer',
      experience: '3 years',
      skills: ['Vue.js', 'JavaScript', 'HTML5', 'CSS3', 'Sass'],
      atsScore: 78,
      aiMatchScore: 77,
      applicationDate: '2024-01-05',
      status: 'Pending',
      currentRole: 'Frontend Developer',
      education: "Bachelor's in CS, USC",
      location: 'Los Angeles, CA',
      projects: 6,
      certificates: 1
    },
    {
      id: 12,
      rank: 12,
      name: 'Daniel Brown',
      photo: 'DB',
      appliedRole: 'Cloud Architect',
      experience: '8 years',
      skills: ['AWS', 'Azure', 'GCP', 'Microservices', 'Serverless'],
      atsScore: 76,
      aiMatchScore: 75,
      applicationDate: '2024-01-04',
      status: 'Rejected',
      currentRole: 'Solutions Architect',
      education: "Master's in CS, Stanford",
      location: 'Seattle, WA',
      projects: 11,
      certificates: 8
    },
    {
      id: 13,
      rank: 13,
      name: 'Sophia Anderson',
      photo: 'SA',
      appliedRole: 'Backend Developer',
      experience: '2 years',
      skills: ['Node.js', 'Express', 'MongoDB', 'REST API', 'Git'],
      atsScore: 74,
      aiMatchScore: 73,
      applicationDate: '2024-01-03',
      status: 'Pending',
      currentRole: 'Junior Backend Dev',
      education: "Bachelor's in CS, UC Berkeley",
      location: 'San Francisco, CA',
      projects: 3,
      certificates: 1
    },
    {
      id: 14,
      rank: 14,
      name: 'Matthew Taylor',
      photo: 'MT',
      appliedRole: 'Full Stack Developer',
      experience: '4 years',
      skills: ['Angular', 'Java', 'Spring Boot', 'MySQL', 'Docker'],
      atsScore: 72,
      aiMatchScore: 71,
      applicationDate: '2024-01-02',
      status: 'Pending',
      currentRole: 'Full Stack Developer',
      education: "Bachelor's in SE, Georgia Tech",
      location: 'Atlanta, GA',
      projects: 5,
      certificates: 2
    },
    {
      id: 15,
      rank: 15,
      name: 'Olivia White',
      photo: 'OW',
      appliedRole: 'Data Engineer',
      experience: '3 years',
      skills: ['Apache Spark', 'Python', 'SQL', 'ETL', 'Data Pipelines'],
      atsScore: 70,
      aiMatchScore: 69,
      applicationDate: '2024-01-01',
      status: 'Rejected',
      currentRole: 'Junior Data Engineer',
      education: "Master's in Data Science, Columbia",
      location: 'New York, NY',
      projects: 4,
      certificates: 2
    }
  ];


  // SECTION 7: Recent Activities
  const recentActivities = [
    { id: 1, action: 'Candidate shortlisted', candidate: 'Sarah Mitchell', time: '2 hours ago', icon: '✅' },
    { id: 2, action: 'Resume analyzed', candidate: 'Michael Chen', time: '4 hours ago', icon: '📄' },
    { id: 3, action: 'Interview scheduled', candidate: 'Emily Rodriguez', time: '6 hours ago', icon: '📅' },
    { id: 4, action: 'Candidate rejected', candidate: 'Daniel Brown', time: '1 day ago', icon: '❌' },
    { id: 5, action: 'Candidate shortlisted', candidate: 'James Wilson', time: '1 day ago', icon: '✅' }
  ];

  // SECTION 6: Recommendations
  const recommendations = [
    { id: 1, candidate: 'Sarah Mitchell', type: 'positive', text: 'Recommended for Interview', icon: '🌟' },
    { id: 2, candidate: 'Michael Chen', type: 'positive', text: 'Strong Frontend Skills', icon: '💪' },
    { id: 3, candidate: 'Emily Rodriguez', type: 'positive', text: 'Good Project Portfolio', icon: '📁' },
    { id: 4, candidate: 'James Wilson', type: 'warning', text: 'Missing Cloud Experience', icon: '⚠️' },
    { id: 5, candidate: 'Lisa Thompson', type: 'positive', text: 'Excellent Communication', icon: '🗣️' }
  ];

  // Top 5 candidates
  const topCandidates = candidatesData.slice(0, 5);

  // Filter and sort candidates
  const getFilteredCandidates = () => {
    return candidatesData.filter(candidate => {
      const matchesSearch = candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           candidate.appliedRole.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = filters.status === 'All' || candidate.status === filters.status;
      const matchesScore = candidate.atsScore >= filters.minScore;
      return matchesSearch && matchesStatus && matchesScore;
    });
  };

  const filteredCandidates = getFilteredCandidates();

  // Handle actions
  const handleSearch = () => {
    // Search functionality (already handled by filter)
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setFilters({
      jobRole: 'All',
      experience: 'All',
      skills: 'All',
      education: 'All',
      location: 'All',
      status: 'All',
      minScore: 0
    });
  };

  const handleSelectCandidate = (candidateId) => {
    if (selectedCandidates.includes(candidateId)) {
      setSelectedCandidates(selectedCandidates.filter(id => id !== candidateId));
    } else if (selectedCandidates.length < 2) {
      setSelectedCandidates([...selectedCandidates, candidateId]);
    }
  };

  const handleCompare = () => {
    if (selectedCandidates.length === 2) {
      setShowComparison(true);
    }
  };

  const handleShortlist = (candidateId) => {
    alert(`Candidate ${candidateId} shortlisted! (UI only)`);
  };

  const handleReject = (candidateId) => {
    if (window.confirm('Are you sure you want to reject this candidate?')) {
      alert(`Candidate ${candidateId} rejected! (UI only)`);
    }
  };

  const handleView = (candidateId) => {
    alert(`View candidate ${candidateId} profile (UI only)`);
  };

  const getComparisonCandidates = () => {
    return candidatesData.filter(c => selectedCandidates.includes(c.id));
  };

  const comparisonCandidates = getComparisonCandidates();

  return (
    <div className="candidate-ranking-page">
      {/* Page Header */}
      <div className="cr-header">
        <div>
          <h1>Candidate Ranking</h1>
          <p className="cr-subtitle">Compare candidates based on AI Resume Analysis and ATS Matching</p>
        </div>
      </div>

      {/* SECTION 1: Summary Cards */}
      <section className="cr-summary-section">
        <div className="summary-grid">
          {summaryCards.map((card, index) => (
            <div key={index} className="summary-card">
              <div className="summary-icon" style={{ color: card.color }}>
                {card.icon}
              </div>
              <div className="summary-content">
                <h3 className="summary-number" style={{ color: card.color }}>{card.number}</h3>
                <p className="summary-title">{card.title}</p>
                <p className="summary-description">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: Search & Filters */}
      <section className="cr-filters-section">
        <div className="filters-card">
          <h3>Search & Filters</h3>
          <div className="filters-grid">
            <div className="filter-group full-width">
              <label>Search Candidate</label>
              <input
                type="text"
                placeholder="Search by name or role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="filter-input"
              />
            </div>

            <div className="filter-group">
              <label>Job Role</label>
              <select
                value={filters.jobRole}
                onChange={(e) => setFilters({ ...filters, jobRole: e.target.value })}
                className="filter-select"
              >
                <option value="All">All Roles</option>
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Full Stack Developer">Full Stack Developer</option>
                <option value="DevOps Engineer">DevOps Engineer</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Experience</label>
              <select
                value={filters.experience}
                onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
                className="filter-select"
              >
                <option value="All">All Experience</option>
                <option value="0-2 years">0-2 years</option>
                <option value="2-5 years">2-5 years</option>
                <option value="5+ years">5+ years</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Location</label>
              <select
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                className="filter-select"
              >
                <option value="All">All Locations</option>
                <option value="San Francisco">San Francisco, CA</option>
                <option value="New York">New York, NY</option>
                <option value="Seattle">Seattle, WA</option>
                <option value="Austin">Austin, TX</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Status</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="filter-select"
              >
                <option value="All">All Status</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Pending">Pending</option>
                <option value="Interview">Interview</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Minimum AI Score</label>
              <input
                type="number"
                min="0"
                max="100"
                value={filters.minScore}
                onChange={(e) => setFilters({ ...filters, minScore: parseInt(e.target.value) || 0 })}
                className="filter-input"
                placeholder="0-100"
              />
            </div>
          </div>

          <div className="filter-actions">
            <button className="btn-search" onClick={handleSearch}>
              <span className="btn-icon">🔍</span>
              Search
            </button>
            <button className="btn-reset" onClick={handleResetFilters}>
              <span className="btn-icon">🔄</span>
              Reset Filters
            </button>
            {selectedCandidates.length === 2 && (
              <button className="btn-compare" onClick={handleCompare}>
                <span className="btn-icon">⚖️</span>
                Compare Selected
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="cr-content-layout">
        <div className="cr-left-column">
          {/* SECTION 3: Candidate Ranking Table */}
          <section className="cr-table-section">
            <div className="section-header">
              <h2>All Candidates ({filteredCandidates.length})</h2>
            </div>
            <div className="table-wrapper">
              <table className="cr-table">
                <thead>
                  <tr>
                    <th>
                      <input type="checkbox" />
                    </th>
                    <th>Rank</th>
                    <th>Candidate</th>
                    <th>Applied Role</th>
                    <th>Experience</th>
                    <th>Skills</th>
                    <th>ATS Score</th>
                    <th>AI Match</th>
                    <th>Applied Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCandidates.map((candidate) => (
                    <tr key={candidate.id} className={selectedCandidates.includes(candidate.id) ? 'selected' : ''}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedCandidates.includes(candidate.id)}
                          onChange={() => handleSelectCandidate(candidate.id)}
                        />
                      </td>
                      <td className="rank-cell">#{candidate.rank}</td>
                      <td className="candidate-cell">
                        <div className="candidate-info">
                          <div className="candidate-avatar">{candidate.photo}</div>
                          <div>
                            <p className="candidate-name">{candidate.name}</p>
                            <p className="candidate-location">{candidate.location}</p>
                          </div>
                        </div>
                      </td>
                      <td>{candidate.appliedRole}</td>
                      <td>{candidate.experience}</td>
                      <td>
                        <div className="skills-cell">
                          {candidate.skills.slice(0, 2).map((skill, index) => (
                            <span key={index} className="skill-badge">{skill}</span>
                          ))}
                          {candidate.skills.length > 2 && (
                            <span className="skill-more">+{candidate.skills.length - 2}</span>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="score-badge ats">{candidate.atsScore}%</div>
                      </td>
                      <td>
                        <div className="score-badge ai">{candidate.aiMatchScore}%</div>
                      </td>
                      <td>{candidate.applicationDate}</td>
                      <td>
                        <span className={`status-badge status-${candidate.status.toLowerCase()}`}>
                          {candidate.status}
                        </span>
                      </td>
                      <td>
                        <div className="action-btns">
                          <button className="action-icon view" onClick={() => handleView(candidate.id)} title="View">
                            👁️
                          </button>
                          <button className="action-icon shortlist" onClick={() => handleShortlist(candidate.id)} title="Shortlist">
                            ✅
                          </button>
                          <button className="action-icon reject" onClick={() => handleReject(candidate.id)} title="Reject">
                            ❌
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 4: Top 5 Candidates */}
          <section className="cr-top-candidates-section">
            <div className="section-header">
              <h2>Top 5 Candidates</h2>
            </div>
            <div className="top-candidates-grid">
              {topCandidates.map((candidate) => (
                <div key={candidate.id} className="top-candidate-card">
                  <div className="candidate-profile">
                    <div className="candidate-photo-large">{candidate.photo}</div>
                    <h3>{candidate.name}</h3>
                    <p className="current-role">{candidate.currentRole}</p>
                  </div>
                  <div className="candidate-details">
                    <div className="detail-row">
                      <span className="detail-label">Experience:</span>
                      <span className="detail-value">{candidate.experience}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Education:</span>
                      <span className="detail-value">{candidate.education}</span>
                    </div>
                  </div>
                  <div className="candidate-skills-preview">
                    <p className="skills-label">Top Skills:</p>
                    <div className="skills-tags">
                      {candidate.skills.slice(0, 3).map((skill, index) => (
                        <span key={index} className="skill-tag-small">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <div className="candidate-scores">
                    <div className="score-item">
                      <span className="score-label">ATS Score</span>
                      <span className="score-value ats">{candidate.atsScore}%</span>
                    </div>
                    <div className="score-item">
                      <span className="score-label">AI Match</span>
                      <span className="score-value ai">{candidate.aiMatchScore}%</span>
                    </div>
                  </div>
                  <button className="btn-view-profile" onClick={() => handleView(candidate.id)}>
                    View Profile
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="cr-right-column">
          {/* SECTION 6: Recruiter Recommendations */}
          <section className="cr-recommendations-section">
            <div className="section-header">
              <h2>Recruiter Recommendations</h2>
            </div>
            <div className="recommendations-list">
              {recommendations.map((rec) => (
                <div key={rec.id} className={`recommendation-card ${rec.type}`}>
                  <div className="rec-icon">{rec.icon}</div>
                  <div className="rec-content">
                    <p className="rec-text">{rec.text}</p>
                    <p className="rec-candidate">{rec.candidate}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 7: Recent Activities */}
          <section className="cr-activities-section">
            <div className="section-header">
              <h2>Recent Activities</h2>
            </div>
            <div className="activities-timeline">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="activity-item">
                  <div className="activity-icon">{activity.icon}</div>
                  <div className="activity-content">
                    <p className="activity-action">{activity.action}</p>
                    <p className="activity-candidate">{activity.candidate}</p>
                    <p className="activity-time">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* SECTION 5: Candidate Comparison Modal */}
      {showComparison && comparisonCandidates.length === 2 && (
        <div className="comparison-modal-overlay" onClick={() => setShowComparison(false)}>
          <div className="comparison-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowComparison(false)}>✕</button>
            <h2 className="modal-title">Candidate Comparison</h2>
            
            <div className="comparison-grid">
              {comparisonCandidates.map((candidate, index) => (
                <div key={candidate.id} className="comparison-card">
                  <div className="comparison-header">
                    <div className="candidate-photo-large">{candidate.photo}</div>
                    <h3>{candidate.name}</h3>
                    <p>{candidate.currentRole}</p>
                  </div>

                  <div className="comparison-section">
                    <h4>Skills</h4>
                    <div className="comparison-skills">
                      {candidate.skills.map((skill, i) => (
                        <span key={i} className="skill-tag-small">{skill}</span>
                      ))}
                    </div>
                  </div>

                  <div className="comparison-section">
                    <h4>Details</h4>
                    <div className="comparison-details">
                      <p><strong>Experience:</strong> {candidate.experience}</p>
                      <p><strong>Education:</strong> {candidate.education}</p>
                      <p><strong>Projects:</strong> {candidate.projects}</p>
                      <p><strong>Certificates:</strong> {candidate.certificates}</p>
                    </div>
                  </div>

                  <div className="comparison-section">
                    <h4>Scores</h4>
                    <div className="comparison-scores">
                      <div className="comparison-score-item">
                        <span>ATS Score</span>
                        <span className="score-big ats">{candidate.atsScore}%</span>
                      </div>
                      <div className="comparison-score-item">
                        <span>AI Match</span>
                        <span className="score-big ai">{candidate.aiMatchScore}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="comparison-actions">
                    <button className="btn-view" onClick={() => handleView(candidate.id)}>
                      View Resume
                    </button>
                    <button className="btn-shortlist" onClick={() => handleShortlist(candidate.id)}>
                      Shortlist
                    </button>
                    <button className="btn-reject-modal" onClick={() => handleReject(candidate.id)}>
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CandidateRanking;
