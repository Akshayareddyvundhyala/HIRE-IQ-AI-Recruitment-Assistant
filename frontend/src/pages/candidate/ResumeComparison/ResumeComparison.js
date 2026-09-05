import { useState } from 'react';
import { Button, Badge, Card, Dropdown } from '../../../components/common/UI';
import './ResumeComparison.css';

function ResumeComparison() {
  const [selectedCandidates, setSelectedCandidates] = useState(['1', '2']);

  // Dummy candidate data
  const candidates = [
    {
      id: '1',
      name: 'Sarah Mitchell',
      title: 'Senior Full Stack Developer',
      photo: 'SM',
      aiScore: 94,
      atsScore: 96,
      experience: '7 years',
      education: [
        { degree: "Master's in Computer Science", school: 'Stanford University', year: '2016' },
        { degree: "Bachelor's in Software Engineering", school: 'UC Berkeley', year: '2014' }
      ],
      skills: [
        { name: 'JavaScript', level: 95 },
        { name: 'React', level: 92 },
        { name: 'Node.js', level: 90 },
        { name: 'TypeScript', level: 88 },
        { name: 'Python', level: 85 },
        { name: 'AWS', level: 86 }
      ],
      projects: [
        { name: 'E-Commerce Platform', role: 'Lead Developer', duration: '6 months' },
        { name: 'Healthcare Portal', role: 'Full Stack Developer', duration: '4 months' },
        { name: 'Analytics Dashboard', role: 'Frontend Developer', duration: '3 months' }
      ],
      certifications: [
        'AWS Certified Solutions Architect',
        'Professional Scrum Master (PSM I)',
        'MongoDB Certified Developer',
        'React Advanced Certification'
      ],
      strengths: [
        'Strong full-stack development expertise',
        'Excellent problem-solving skills',
        'Proven leadership abilities',
        'Deep cloud architecture knowledge'
      ],
      weaknesses: [
        'Limited mobile development experience',
        'Less familiar with machine learning',
        'Limited enterprise experience'
      ],
      missingSkills: ['Go', 'Rust', 'Machine Learning']
    },
    {
      id: '2',
      name: 'Michael Johnson',
      title: 'Full Stack Developer',
      photo: 'MJ',
      aiScore: 88,
      atsScore: 92,
      experience: '5 years',
      education: [
        { degree: "Bachelor's in Computer Science", school: 'MIT', year: '2018' }
      ],
      skills: [
        { name: 'JavaScript', level: 90 },
        { name: 'React', level: 88 },
        { name: 'Node.js', level: 85 },
        { name: 'TypeScript', level: 82 },
        { name: 'MongoDB', level: 87 },
        { name: 'Docker', level: 83 }
      ],
      projects: [
        { name: 'Social Media Platform', role: 'Backend Developer', duration: '5 months' },
        { name: 'Real-time Chat App', role: 'Full Stack Developer', duration: '3 months' }
      ],
      certifications: [
        'MongoDB Certified Developer',
        'Docker Certified Associate'
      ],
      strengths: [
        'Strong backend development skills',
        'Good team collaboration',
        'Fast learner',
        'Strong debugging skills'
      ],
      weaknesses: [
        'Limited leadership experience',
        'Less experience with cloud platforms',
        'Needs improvement in system design'
      ],
      missingSkills: ['AWS', 'Kubernetes', 'Python', 'System Design']
    },
    {
      id: '3',
      name: 'Emma Wilson',
      title: 'Frontend Developer',
      photo: 'EW',
      aiScore: 85,
      atsScore: 89,
      experience: '4 years',
      education: [
        { degree: "Bachelor's in Web Development", school: 'Georgia Tech', year: '2019' }
      ],
      skills: [
        { name: 'JavaScript', level: 92 },
        { name: 'React', level: 94 },
        { name: 'Vue.js', level: 88 },
        { name: 'CSS', level: 95 },
        { name: 'TypeScript', level: 85 },
        { name: 'UI/UX', level: 90 }
      ],
      projects: [
        { name: 'Design System Library', role: 'Lead Frontend', duration: '4 months' },
        { name: 'E-commerce Frontend', role: 'UI Developer', duration: '3 months' }
      ],
      certifications: [
        'React Advanced Certification',
        'Google UX Design Certificate'
      ],
      strengths: [
        'Exceptional UI/UX skills',
        'Strong frontend expertise',
        'Great attention to detail',
        'Modern framework proficiency'
      ],
      weaknesses: [
        'Limited backend experience',
        'No cloud platform knowledge',
        'Lacks full-stack experience'
      ],
      missingSkills: ['Node.js', 'Backend Development', 'AWS', 'Database Design']
    }
  ];

  const candidateOptions = candidates.map(c => ({ 
    value: c.id, 
    label: `${c.name} - ${c.title}` 
  }));

  const getCandidate = (id) => candidates.find(c => c.id === id);

  const compareValues = (val1, val2) => {
    if (val1 > val2) return 'winner';
    if (val1 < val2) return 'lower';
    return 'equal';
  };

  const handleAction = (candidateId, action) => {
    const candidate = getCandidate(candidateId);
    alert(`${action} - ${candidate.name}`);
  };

  const getRecommendation = () => {
    const scores = selectedCandidates.map(id => {
      const candidate = getCandidate(id);
      return {
        id,
        name: candidate.name,
        totalScore: candidate.aiScore + candidate.atsScore
      };
    });
    
    scores.sort((a, b) => b.totalScore - a.totalScore);
    return scores[0];
  };

  const recommendation = getRecommendation();
  const selected = selectedCandidates.map(id => getCandidate(id));

  return (
    <div className="comparison-page">
      <div className="comparison-container">
        {/* Header */}
        <div className="comparison-header">
          <h1 className="comparison-title">Resume Comparison</h1>
          <p className="comparison-subtitle">Compare candidates side by side</p>
        </div>

        {/* Candidate Selection */}
        <Card title="Select Candidates to Compare">
          <div className="candidate-selectors">
            <Dropdown
              label="Candidate 1"
              options={candidateOptions}
              value={selectedCandidates[0]}
              onChange={(val) => setSelectedCandidates([val, selectedCandidates[1]])}
            />
            <Dropdown
              label="Candidate 2"
              options={candidateOptions}
              value={selectedCandidates[1]}
              onChange={(val) => setSelectedCandidates([selectedCandidates[0], val])}
            />
          </div>
        </Card>

        {/* Comparison Grid */}
        <div className="comparison-grid">
          {/* Headers */}
          <div className="comparison-row comparison-row-header">
            <div className="comparison-category">Category</div>
            {selected.map(candidate => (
              <div key={candidate.id} className="comparison-candidate">
                <div className="candidate-header">
                  <div className="candidate-avatar">{candidate.photo}</div>
                  <div>
                    <h3 className="candidate-name">{candidate.name}</h3>
                    <p className="candidate-title">{candidate.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* AI Score */}
          <div className="comparison-row">
            <div className="comparison-category">
              <strong>AI Match Score</strong>
              <span className="category-desc">Overall AI compatibility</span>
            </div>
            {selected.map((candidate, idx) => (
              <div 
                key={candidate.id}
                className={`comparison-value ${compareValues(
                  candidate.aiScore,
                  selected[(idx + 1) % selected.length].aiScore
                )}`}
              >
                <div className="score-circle">
                  <span className="score-number">{candidate.aiScore}</span>
                  <span className="score-max">/100</span>
                </div>
              </div>
            ))}
          </div>

          {/* ATS Score */}
          <div className="comparison-row">
            <div className="comparison-category">
              <strong>ATS Score</strong>
              <span className="category-desc">Resume formatting score</span>
            </div>
            {selected.map((candidate, idx) => (
              <div 
                key={candidate.id}
                className={`comparison-value ${compareValues(
                  candidate.atsScore,
                  selected[(idx + 1) % selected.length].atsScore
                )}`}
              >
                <div className="score-circle">
                  <span className="score-number">{candidate.atsScore}</span>
                  <span className="score-max">/100</span>
                </div>
              </div>
            ))}
          </div>

          {/* Experience */}
          <div className="comparison-row">
            <div className="comparison-category">
              <strong>Experience</strong>
              <span className="category-desc">Total work experience</span>
            </div>
            {selected.map(candidate => (
              <div key={candidate.id} className="comparison-value">
                <Badge variant="info" size="large">{candidate.experience}</Badge>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="comparison-row">
            <div className="comparison-category">
              <strong>Education</strong>
              <span className="category-desc">Academic qualifications</span>
            </div>
            {selected.map((candidate, idx) => (
              <div 
                key={candidate.id}
                className={`comparison-value ${compareValues(
                  candidate.education.length,
                  selected[(idx + 1) % selected.length].education.length
                )}`}
              >
                <div className="education-list">
                  {candidate.education.map((edu, i) => (
                    <div key={i} className="education-item">
                      <strong>{edu.degree}</strong>
                      <span>{edu.school}</span>
                      <span className="edu-year">{edu.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="comparison-row">
            <div className="comparison-category">
              <strong>Skills</strong>
              <span className="category-desc">Technical proficiency</span>
            </div>
            {selected.map(candidate => (
              <div key={candidate.id} className="comparison-value">
                <div className="skills-list">
                  {candidate.skills.map((skill, i) => (
                    <div key={i} className="skill-item-comp">
                      <div className="skill-header">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-level">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <div 
                          className="skill-progress"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div className="comparison-row">
            <div className="comparison-category">
              <strong>Projects</strong>
              <span className="category-desc">Notable work</span>
            </div>
            {selected.map((candidate, idx) => (
              <div 
                key={candidate.id}
                className={`comparison-value ${compareValues(
                  candidate.projects.length,
                  selected[(idx + 1) % selected.length].projects.length
                )}`}
              >
                <div className="projects-list">
                  {candidate.projects.map((project, i) => (
                    <div key={i} className="project-item">
                      <strong>{project.name}</strong>
                      <span>{project.role}</span>
                      <Badge variant="secondary" size="small">{project.duration}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="comparison-row">
            <div className="comparison-category">
              <strong>Certifications</strong>
              <span className="category-desc">Professional certificates</span>
            </div>
            {selected.map((candidate, idx) => (
              <div 
                key={candidate.id}
                className={`comparison-value ${compareValues(
                  candidate.certifications.length,
                  selected[(idx + 1) % selected.length].certifications.length
                )}`}
              >
                <div className="cert-list">
                  {candidate.certifications.map((cert, i) => (
                    <Badge key={i} variant="success">{cert}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Strengths */}
          <div className="comparison-row">
            <div className="comparison-category">
              <strong>Strengths</strong>
              <span className="category-desc">Key advantages</span>
            </div>
            {selected.map(candidate => (
              <div key={candidate.id} className="comparison-value">
                <ul className="strengths-list">
                  {candidate.strengths.map((strength, i) => (
                    <li key={i}>
                      <span className="strength-icon">✓</span>
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Weaknesses */}
          <div className="comparison-row">
            <div className="comparison-category">
              <strong>Weaknesses</strong>
              <span className="category-desc">Areas for improvement</span>
            </div>
            {selected.map(candidate => (
              <div key={candidate.id} className="comparison-value">
                <ul className="weaknesses-list">
                  {candidate.weaknesses.map((weakness, i) => (
                    <li key={i}>
                      <span className="weakness-icon">!</span>
                      {weakness}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Missing Skills */}
          <div className="comparison-row">
            <div className="comparison-category">
              <strong>Missing Skills</strong>
              <span className="category-desc">Skills gap analysis</span>
            </div>
            {selected.map(candidate => (
              <div key={candidate.id} className="comparison-value">
                <div className="missing-skills">
                  {candidate.missingSkills.map((skill, i) => (
                    <Badge key={i} variant="warning">{skill}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="comparison-row comparison-row-actions">
            <div className="comparison-category">
              <strong>Actions</strong>
            </div>
            {selected.map(candidate => (
              <div key={candidate.id} className="comparison-value">
                <div className="action-buttons">
                  <Button 
                    size="small" 
                    variant="success"
                    onClick={() => handleAction(candidate.id, 'Shortlist')}
                  >
                    Shortlist
                  </Button>
                  <Button 
                    size="small" 
                    variant="primary"
                    onClick={() => handleAction(candidate.id, 'Schedule Interview')}
                  >
                    Interview
                  </Button>
                  <Button 
                    size="small" 
                    variant="danger"
                    onClick={() => handleAction(candidate.id, 'Reject')}
                  >
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Overall Recommendation */}
        <Card title="Overall Recommendation" className="recommendation-card">
          <div className="recommendation-content">
            <div className="recommendation-icon">🏆</div>
            <div>
              <h3 className="recommendation-title">
                Best Match: {recommendation.name}
              </h3>
              <p className="recommendation-text">
                Based on the comprehensive analysis of AI scores, ATS compatibility, skills, 
                experience, and qualifications, <strong>{recommendation.name}</strong> is the 
                recommended candidate for this position. They scored highest in overall evaluation 
                with a combined score of {recommendation.totalScore}/200.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default ResumeComparison;
