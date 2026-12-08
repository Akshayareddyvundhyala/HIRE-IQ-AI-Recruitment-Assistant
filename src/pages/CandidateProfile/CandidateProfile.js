import { useState } from 'react';
import './CandidateProfile.css';

/**
 * Candidate Profile Page Component
 * Comprehensive candidate profile with all details
 */
function CandidateProfile() {
  const [notes, setNotes] = useState('');

  // Comprehensive Candidate Data
  const candidate = {
    name: 'Sarah Mitchell',
    title: 'Senior Full Stack Developer',
    photo: 'SM',
    email: 'sarah.mitchell@email.com',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/sarahmitchell',
    github: 'github.com/sarahmitchell',
    website: 'sarahmitchell.dev',
    appliedFor: 'Senior Full Stack Developer',
    appliedDate: '2024-01-15',
    status: 'Shortlisted',
    experience: '7 years',
    currentSalary: '$110,000',
    expectedSalary: '$130,000 - $150,000',
    noticePeriod: '2 weeks',
    resumeScore: 92,
    atsScore: 96,
    aiMatchScore: 94
  };

  // Education Timeline
  const education = [
    {
      degree: "Master's in Computer Science",
      institution: 'Stanford University',
      location: 'Stanford, CA',
      period: '2014 - 2016',
      gpa: '3.9/4.0',
      highlights: ['Machine Learning Specialization', 'Dean\'s List', 'Research Assistant']
    },
    {
      degree: "Bachelor's in Software Engineering",
      institution: 'UC Berkeley',
      location: 'Berkeley, CA',
      period: '2010 - 2014',
      gpa: '3.8/4.0',
      highlights: ['Summa Cum Laude', 'CS Society President', 'Hackathon Winner']
    }
  ];

  // Experience Timeline
  const experience = [
    {
      title: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      location: 'San Francisco, CA',
      period: '2020 - Present',
      duration: '4 years',
      description: 'Leading development of cloud-based enterprise applications',
      achievements: [
        'Led team of 5 developers in building scalable microservices architecture',
        'Improved application performance by 40% through optimization',
        'Implemented CI/CD pipeline reducing deployment time by 60%',
        'Mentored 3 junior developers and conducted code reviews'
      ]
    },
    {
      title: 'Full Stack Developer',
      company: 'StartupXYZ',
      location: 'San Francisco, CA',
      period: '2018 - 2020',
      duration: '2 years',
      description: 'Developed full-stack web applications using MERN stack',
      achievements: [
        'Built RESTful APIs serving 50,000+ daily active users',
        'Developed responsive frontend using React and Redux',
        'Integrated third-party services (Stripe, AWS, SendGrid)',
        'Participated in agile development and sprint planning'
      ]
    },
    {
      title: 'Frontend Developer',
      company: 'Digital Agency Pro',
      location: 'San Jose, CA',
      period: '2016 - 2018',
      duration: '2 years',
      description: 'Created modern, responsive web interfaces for clients',
      achievements: [
        'Developed 20+ client websites using React and Vue.js',
        'Ensured cross-browser compatibility and responsive design',
        'Collaborated with designers to implement pixel-perfect UIs',
        'Achieved 95+ PageSpeed scores on all projects'
      ]
    }
  ];

  // Skills
  const skills = [
    { name: 'JavaScript', level: 95, category: 'Programming' },
    { name: 'React', level: 92, category: 'Frontend' },
    { name: 'Node.js', level: 90, category: 'Backend' },
    { name: 'TypeScript', level: 88, category: 'Programming' },
    { name: 'Python', level: 85, category: 'Programming' },
    { name: 'MongoDB', level: 87, category: 'Database' },
    { name: 'PostgreSQL', level: 84, category: 'Database' },
    { name: 'AWS', level: 86, category: 'Cloud' },
    { name: 'Docker', level: 83, category: 'DevOps' },
    { name: 'Kubernetes', level: 80, category: 'DevOps' },
    { name: 'GraphQL', level: 82, category: 'Backend' },
    { name: 'Redux', level: 89, category: 'Frontend' }
  ];

  // Projects
  const projects = [
    {
      name: 'E-Commerce Platform',
      role: 'Lead Developer',
      duration: '6 months',
      description: 'Built a scalable e-commerce platform handling 10,000+ transactions daily',
      technologies: ['React', 'Node.js', 'MongoDB', 'Redis', 'AWS'],
      highlights: [
        'Implemented real-time inventory management',
        'Integrated payment gateway (Stripe)',
        'Built admin dashboard with analytics'
      ]
    },
    {
      name: 'Healthcare Portal',
      role: 'Full Stack Developer',
      duration: '4 months',
      description: 'Developed HIPAA-compliant healthcare management system',
      technologies: ['React', 'Express', 'PostgreSQL', 'Docker'],
      highlights: [
        'Implemented secure patient data management',
        'Built appointment scheduling system',
        'Created telemedicine video integration'
      ]
    },
    {
      name: 'Analytics Dashboard',
      role: 'Frontend Developer',
      duration: '3 months',
      description: 'Created real-time analytics dashboard for business intelligence',
      technologies: ['React', 'D3.js', 'WebSocket', 'Chart.js'],
      highlights: [
        'Visualized complex data with interactive charts',
        'Implemented real-time data streaming',
        'Achieved sub-second data refresh rates'
      ]
    }
  ];

  // Certifications
  const certifications = [
    {
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: 'Dec 2023',
      id: 'AWS-SA-2023-12345'
    },
    {
      name: 'Professional Scrum Master (PSM I)',
      issuer: 'Scrum.org',
      date: 'Aug 2023',
      id: 'PSM-2023-67890'
    },
    {
      name: 'MongoDB Certified Developer',
      issuer: 'MongoDB University',
      date: 'Jun 2023',
      id: 'MDB-2023-54321'
    },
    {
      name: 'React Advanced Certification',
      issuer: 'Meta',
      date: 'Mar 2023',
      id: 'META-REACT-2023'
    }
  ];

  // Languages
  const languages = [
    { name: 'English', proficiency: 'Native' },
    { name: 'Spanish', proficiency: 'Professional' },
    { name: 'French', proficiency: 'Intermediate' },
    { name: 'Mandarin', proficiency: 'Basic' }
  ];

  // Strengths
  const strengths = [
    'Strong full-stack development expertise with 7 years of experience',
    'Excellent problem-solving and debugging skills',
    'Proven leadership in managing development teams',
    'Deep knowledge of cloud architecture and microservices',
    'Strong communication and collaboration abilities',
    'Continuous learner with multiple recent certifications',
    'Experience with agile methodologies and DevOps practices'
  ];

  // Weaknesses
  const weaknesses = [
    'Limited experience with mobile app development (iOS/Android)',
    'Could improve knowledge of machine learning frameworks',
    'Less familiar with Rust and Go programming languages',
    'Limited experience in large enterprise environments (>1000 employees)'
  ];

  // Handle button actions
  const handleDownloadResume = () => {
    alert('Downloading resume... (UI only)');
  };

  const handleShortlist = () => {
    alert('Candidate shortlisted! (UI only)');
  };

  const handleReject = () => {
    if (window.confirm('Are you sure you want to reject this candidate?')) {
      alert('Candidate rejected (UI only)');
    }
  };

  const handleScheduleInterview = () => {
    alert('Opening interview scheduler... (UI only)');
  };

  const handleSaveNotes = () => {
    alert('Notes saved successfully! (UI only)');
  };


  return (
    <div className="candidate-profile-page">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="header-main">
          <div className="profile-photo-section">
            <div className="profile-photo">{candidate.photo}</div>
            <span className={`status-badge status-${candidate.status.toLowerCase()}`}>
              {candidate.status}
            </span>
          </div>
          
          <div className="profile-info-section">
            <h1 className="candidate-name">{candidate.name}</h1>
            <p className="candidate-title">{candidate.title}</p>
            <div className="profile-meta">
              <span className="meta-item">
                <span className="meta-icon">📍</span>
                {candidate.location}
              </span>
              <span className="meta-item">
                <span className="meta-icon">💼</span>
                {candidate.experience} Experience
              </span>
              <span className="meta-item">
                <span className="meta-icon">📅</span>
                Applied: {candidate.appliedDate}
              </span>
            </div>
          </div>

          <div className="profile-actions-section">
            <button className="btn-primary-profile" onClick={handleScheduleInterview}>
              <span className="btn-icon">📅</span>
              Schedule Interview
            </button>
            <button className="btn-success-profile" onClick={handleShortlist}>
              <span className="btn-icon">✅</span>
              Shortlist
            </button>
            <button className="btn-danger-profile" onClick={handleReject}>
              <span className="btn-icon">❌</span>
              Reject
            </button>
            <button className="btn-secondary-profile" onClick={handleDownloadResume}>
              <span className="btn-icon">📥</span>
              Download Resume
            </button>
          </div>
        </div>

        {/* Score Cards */}
        <div className="score-cards">
          <div className="score-card">
            <div className="score-circle resume">
              <span className="score-value">{candidate.resumeScore}</span>
              <span className="score-max">/100</span>
            </div>
            <p className="score-label">Resume Score</p>
          </div>
          <div className="score-card">
            <div className="score-circle ats">
              <span className="score-value">{candidate.atsScore}</span>
              <span className="score-max">/100</span>
            </div>
            <p className="score-label">ATS Score</p>
          </div>
          <div className="score-card">
            <div className="score-circle ai">
              <span className="score-value">{candidate.aiMatchScore}</span>
              <span className="score-max">/100</span>
            </div>
            <p className="score-label">AI Match Score</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="profile-content-grid">
        {/* Left Column */}
        <div className="profile-left-column">
          {/* Contact Information */}
          <section className="profile-section">
            <h3 className="section-title">Contact Information</h3>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <div>
                  <p className="contact-label">Email</p>
                  <p className="contact-value">{candidate.email}</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📱</span>
                <div>
                  <p className="contact-label">Phone</p>
                  <p className="contact-value">{candidate.phone}</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">💼</span>
                <div>
                  <p className="contact-label">LinkedIn</p>
                  <p className="contact-value contact-link">{candidate.linkedin}</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">💻</span>
                <div>
                  <p className="contact-label">GitHub</p>
                  <p className="contact-value contact-link">{candidate.github}</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">🌐</span>
                <div>
                  <p className="contact-label">Website</p>
                  <p className="contact-value contact-link">{candidate.website}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Personal Details */}
          <section className="profile-section">
            <h3 className="section-title">Personal Details</h3>
            <div className="details-grid">
              <div className="detail-item">
                <p className="detail-label">Applied For</p>
                <p className="detail-value">{candidate.appliedFor}</p>
              </div>
              <div className="detail-item">
                <p className="detail-label">Current Salary</p>
                <p className="detail-value">{candidate.currentSalary}</p>
              </div>
              <div className="detail-item">
                <p className="detail-label">Expected Salary</p>
                <p className="detail-value">{candidate.expectedSalary}</p>
              </div>
              <div className="detail-item">
                <p className="detail-label">Notice Period</p>
                <p className="detail-value">{candidate.noticePeriod}</p>
              </div>
            </div>
          </section>

          {/* Skills */}
          <section className="profile-section">
            <h3 className="section-title">Skills</h3>
            <div className="skills-list">
              {skills.map((skill, index) => (
                <div key={index} className="skill-item-profile">
                  <div className="skill-header-profile">
                    <span className="skill-name-profile">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="skill-bar-profile">
                    <div 
                      className="skill-progress-profile"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <span className="skill-category">{skill.category}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Languages */}
          <section className="profile-section">
            <h3 className="section-title">Languages</h3>
            <div className="languages-grid">
              {languages.map((lang, index) => (
                <div key={index} className="language-item">
                  <span className="language-icon">🌍</span>
                  <div>
                    <p className="language-name">{lang.name}</p>
                    <p className="language-proficiency">{lang.proficiency}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Strengths */}
          <section className="profile-section">
            <h3 className="section-title">Strengths</h3>
            <ul className="strengths-list">
              {strengths.map((strength, index) => (
                <li key={index}>
                  <span className="strength-icon">✅</span>
                  {strength}
                </li>
              ))}
            </ul>
          </section>

          {/* Weaknesses */}
          <section className="profile-section">
            <h3 className="section-title">Areas for Development</h3>
            <ul className="weaknesses-list">
              {weaknesses.map((weakness, index) => (
                <li key={index}>
                  <span className="weakness-icon">⚠️</span>
                  {weakness}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Right Column */}
        <div className="profile-right-column">
          {/* Education Timeline */}
          <section className="profile-section">
            <h3 className="section-title">Education</h3>
            <div className="timeline">
              {education.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-icon">🎓</div>
                  <div className="timeline-content">
                    <h4 className="timeline-title">{edu.degree}</h4>
                    <p className="timeline-subtitle">{edu.institution}</p>
                    <p className="timeline-location">{edu.location}</p>
                    <p className="timeline-period">{edu.period}</p>
                    <p className="timeline-gpa">GPA: {edu.gpa}</p>
                    <ul className="timeline-highlights">
                      {edu.highlights.map((highlight, idx) => (
                        <li key={idx}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience Timeline */}
          <section className="profile-section">
            <h3 className="section-title">Work Experience</h3>
            <div className="timeline">
              {experience.map((exp, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-icon">💼</div>
                  <div className="timeline-content">
                    <h4 className="timeline-title">{exp.title}</h4>
                    <p className="timeline-subtitle">{exp.company}</p>
                    <p className="timeline-location">{exp.location}</p>
                    <p className="timeline-period">{exp.period} • {exp.duration}</p>
                    <p className="timeline-description">{exp.description}</p>
                    <ul className="timeline-achievements">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="profile-section">
            <h3 className="section-title">Projects</h3>
            <div className="projects-list">
              {projects.map((project, index) => (
                <div key={index} className="project-card">
                  <div className="project-header">
                    <h4 className="project-name">{project.name}</h4>
                    <span className="project-role">{project.role}</span>
                  </div>
                  <p className="project-duration">{project.duration}</p>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  <ul className="project-highlights">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section className="profile-section">
            <h3 className="section-title">Certifications</h3>
            <div className="certifications-grid">
              {certifications.map((cert, index) => (
                <div key={index} className="certification-card">
                  <div className="cert-icon">🏆</div>
                  <div className="cert-content">
                    <h4 className="cert-name">{cert.name}</h4>
                    <p className="cert-issuer">{cert.issuer}</p>
                    <p className="cert-date">{cert.date}</p>
                    <p className="cert-id">ID: {cert.id}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recruiter Notes */}
          <section className="profile-section">
            <h3 className="section-title">Recruiter Notes</h3>
            <div className="notes-section">
              <textarea
                className="notes-textarea"
                placeholder="Add your notes about this candidate..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows="8"
              ></textarea>
              <button className="btn-save-notes" onClick={handleSaveNotes}>
                <span className="btn-icon">💾</span>
                Save Notes
              </button>
            </div>
          </section>

          {/* Resume Preview */}
          <section className="profile-section">
            <h3 className="section-title">Resume Preview</h3>
            <div className="resume-preview-section">
              <div className="resume-preview-placeholder">
                <span className="resume-icon">📄</span>
                <p className="resume-filename">Sarah_Mitchell_Resume.pdf</p>
                <p className="resume-size">2.4 MB</p>
                <button className="btn-view-resume" onClick={handleDownloadResume}>
                  <span className="btn-icon">👁️</span>
                  View Full Resume
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default CandidateProfile;

