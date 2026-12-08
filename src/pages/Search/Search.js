import { useState, useEffect } from 'react';
import './Search.css';

function Search() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Dummy Search Data
  const searchData = {
    candidates: [
      { id: 1, name: 'Sarah Mitchell', title: 'Senior Full Stack Developer', location: 'San Francisco, CA', skills: ['JavaScript', 'React', 'Node.js'], experience: '7 years', resumeName: 'Sarah_Mitchell_Resume.pdf' },
      { id: 2, name: 'Michael Johnson', title: 'Product Manager', location: 'New York, NY', skills: ['Product Strategy', 'Agile', 'Analytics'], experience: '5 years', resumeName: 'Michael_Johnson_CV.pdf' },
      { id: 3, name: 'Emma Wilson', title: 'UX Designer', location: 'Austin, TX', skills: ['Figma', 'UI/UX', 'Prototyping'], experience: '4 years', resumeName: 'Emma_Wilson_Resume.pdf' },
      { id: 4, name: 'David Lee', title: 'Backend Developer', location: 'Seattle, WA', skills: ['Python', 'Django', 'PostgreSQL'], experience: '6 years', resumeName: 'David_Lee_CV.pdf' },
      { id: 5, name: 'Lisa Chen', title: 'Frontend Developer', location: 'Los Angeles, CA', skills: ['React', 'Vue.js', 'CSS'], experience: '3 years', resumeName: 'Lisa_Chen_Resume.pdf' },
      { id: 6, name: 'Robert Brown', title: 'DevOps Engineer', location: 'Chicago, IL', skills: ['Docker', 'Kubernetes', 'AWS'], experience: '8 years', resumeName: 'Robert_Brown_CV.pdf' },
      { id: 7, name: 'Jennifer Davis', title: 'Data Scientist', location: 'Boston, MA', skills: ['Python', 'Machine Learning', 'TensorFlow'], experience: '5 years', resumeName: 'Jennifer_Davis_Resume.pdf' },
      { id: 8, name: 'James Martinez', title: 'Mobile Developer', location: 'Miami, FL', skills: ['React Native', 'iOS', 'Android'], experience: '4 years', resumeName: 'James_Martinez_CV.pdf' },
      { id: 9, name: 'Patricia Garcia', title: 'QA Engineer', location: 'Denver, CO', skills: ['Selenium', 'Testing', 'Automation'], experience: '6 years', resumeName: 'Patricia_Garcia_Resume.pdf' },
      { id: 10, name: 'Christopher Taylor', title: 'Security Engineer', location: 'San Francisco, CA', skills: ['Security', 'Penetration Testing', 'CISSP'], experience: '7 years', resumeName: 'Christopher_Taylor_CV.pdf' }
    ],
    jobs: [
      { id: 1, title: 'Senior Full Stack Developer', company: 'Tech Innovations Inc.', location: 'San Francisco, CA', skills: ['JavaScript', 'React', 'Node.js'], type: 'Full-time', applicants: 45 },
      { id: 2, title: 'Product Manager', company: 'StartupXYZ', location: 'New York, NY', skills: ['Product Strategy', 'Agile'], type: 'Full-time', applicants: 32 },
      { id: 3, title: 'UX Designer', company: 'Design Studio Pro', location: 'Austin, TX', skills: ['Figma', 'UI/UX'], type: 'Contract', applicants: 28 },
      { id: 4, title: 'Backend Developer', company: 'Cloud Systems Corp', location: 'Seattle, WA', skills: ['Python', 'Django'], type: 'Full-time', applicants: 19 },
      { id: 5, title: 'Frontend Developer', company: 'Web Solutions Ltd', location: 'Los Angeles, CA', skills: ['React', 'Vue.js'], type: 'Full-time', applicants: 41 },
      { id: 6, title: 'DevOps Engineer', company: 'Infrastructure Tech', location: 'Chicago, IL', skills: ['Docker', 'Kubernetes'], type: 'Full-time', applicants: 23 },
      { id: 7, title: 'Data Scientist', company: 'Analytics Hub', location: 'Boston, MA', skills: ['Python', 'Machine Learning'], type: 'Full-time', applicants: 37 },
      { id: 8, title: 'Mobile Developer', company: 'App Creators Inc', location: 'Miami, FL', skills: ['React Native', 'iOS'], type: 'Full-time', applicants: 29 }
    ]
  };

  // Generate suggestions based on search query
  useEffect(() => {
    if (searchQuery.length > 0) {
      const query = searchQuery.toLowerCase();
      const allSuggestions = [];

      // Search candidates
      searchData.candidates.forEach(candidate => {
        if (candidate.name.toLowerCase().includes(query)) {
          allSuggestions.push({ type: 'candidate', text: candidate.name, icon: '👤' });
        }
        if (candidate.title.toLowerCase().includes(query)) {
          allSuggestions.push({ type: 'job-title', text: candidate.title, icon: '💼' });
        }
        candidate.skills.forEach(skill => {
          if (skill.toLowerCase().includes(query) && !allSuggestions.find(s => s.text === skill)) {
            allSuggestions.push({ type: 'skill', text: skill, icon: '🔧' });
          }
        });
        if (candidate.location.toLowerCase().includes(query) && !allSuggestions.find(s => s.text === candidate.location)) {
          allSuggestions.push({ type: 'location', text: candidate.location, icon: '📍' });
        }
        if (candidate.resumeName.toLowerCase().includes(query)) {
          allSuggestions.push({ type: 'resume', text: candidate.resumeName, icon: '📄' });
        }
      });

      // Search jobs
      searchData.jobs.forEach(job => {
        if (job.title.toLowerCase().includes(query) && !allSuggestions.find(s => s.text === job.title)) {
          allSuggestions.push({ type: 'job', text: job.title, icon: '💼' });
        }
        if (job.company.toLowerCase().includes(query) && !allSuggestions.find(s => s.text === job.company)) {
          allSuggestions.push({ type: 'company', text: job.company, icon: '🏢' });
        }
        if (job.location.toLowerCase().includes(query) && !allSuggestions.find(s => s.text === job.location)) {
          allSuggestions.push({ type: 'location', text: job.location, icon: '📍' });
        }
      });

      setSuggestions(allSuggestions.slice(0, 8));
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  // Perform search
  const handleSearch = (query = searchQuery) => {
    if (!query) {
      setSearchResults([]);
      return;
    }

    const q = query.toLowerCase();
    const results = [];

    // Search candidates
    searchData.candidates.forEach(candidate => {
      const matchScore = 
        (candidate.name.toLowerCase().includes(q) ? 10 : 0) +
        (candidate.title.toLowerCase().includes(q) ? 8 : 0) +
        (candidate.skills.some(s => s.toLowerCase().includes(q)) ? 6 : 0) +
        (candidate.location.toLowerCase().includes(q) ? 4 : 0) +
        (candidate.resumeName.toLowerCase().includes(q) ? 5 : 0);

      if (matchScore > 0) {
        results.push({ ...candidate, type: 'candidate', matchScore });
      }
    });

    // Search jobs
    searchData.jobs.forEach(job => {
      const matchScore = 
        (job.title.toLowerCase().includes(q) ? 10 : 0) +
        (job.company.toLowerCase().includes(q) ? 8 : 0) +
        (job.skills.some(s => s.toLowerCase().includes(q)) ? 6 : 0) +
        (job.location.toLowerCase().includes(q) ? 4 : 0);

      if (matchScore > 0) {
        results.push({ ...job, type: 'job', matchScore });
      }
    });

    // Sort by match score
    results.sort((a, b) => b.matchScore - a.matchScore);
    setSearchResults(results);
    setShowSuggestions(false);
  };

  const handleSuggestionClick = (suggestionText) => {
    setSearchQuery(suggestionText);
    handleSearch(suggestionText);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const filteredResults = activeFilter === 'all' 
    ? searchResults 
    : searchResults.filter(r => r.type === activeFilter);

  const candidateCount = searchResults.filter(r => r.type === 'candidate').length;
  const jobCount = searchResults.filter(r => r.type === 'job').length;

  return (
    <div className="search-page">
      <div className="search-container">
        {/* Search Header */}
        <div className="search-header">
          <h1 className="search-title">Search</h1>
          <p className="search-subtitle">Find candidates, jobs, skills, and more</p>
        </div>

        {/* Search Bar */}
        <div className="search-bar-wrapper">
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search for candidates, jobs, skills, locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            {searchQuery && (
              <button 
                className="clear-search"
                onClick={() => {
                  setSearchQuery('');
                  setSearchResults([]);
                  setSuggestions([]);
                }}
              >
                ×
              </button>
            )}
            <button className="search-button" onClick={() => handleSearch()}>
              Search
            </button>
          </div>

          {/* Suggestions Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="suggestions-dropdown">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="suggestion-item"
                  onClick={() => handleSuggestionClick(suggestion.text)}
                >
                  <span className="suggestion-icon">{suggestion.icon}</span>
                  <span className="suggestion-text">{suggestion.text}</span>
                  <span className="suggestion-type">{suggestion.type}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Filter Tabs */}
        {searchResults.length > 0 && (
          <div className="filter-tabs">
            <button
              className={`filter-tab ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All Results
              <span className="tab-count">{searchResults.length}</span>
            </button>
            <button
              className={`filter-tab ${activeFilter === 'candidate' ? 'active' : ''}`}
              onClick={() => setActiveFilter('candidate')}
            >
              Candidates
              <span className="tab-count">{candidateCount}</span>
            </button>
            <button
              className={`filter-tab ${activeFilter === 'job' ? 'active' : ''}`}
              onClick={() => setActiveFilter('job')}
            >
              Jobs
              <span className="tab-count">{jobCount}</span>
            </button>
          </div>
        )}

        {/* Search Results */}
        <div className="search-results">
          {searchQuery === '' && searchResults.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3 className="empty-title">Start Your Search</h3>
              <p className="empty-message">
                Search for candidates by name, skills, location, or job title.
                <br />
                Find jobs by title, company, or required skills.
              </p>
              <div className="search-examples">
                <p className="examples-title">Try searching for:</p>
                <div className="example-tags">
                  <button className="example-tag" onClick={() => handleSuggestionClick('React')}>React</button>
                  <button className="example-tag" onClick={() => handleSuggestionClick('Product Manager')}>Product Manager</button>
                  <button className="example-tag" onClick={() => handleSuggestionClick('San Francisco')}>San Francisco</button>
                  <button className="example-tag" onClick={() => handleSuggestionClick('Python')}>Python</button>
                </div>
              </div>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">😕</div>
              <h3 className="empty-title">No Results Found</h3>
              <p className="empty-message">
                We couldn't find any matches for "{searchQuery}".
                <br />
                Try different keywords or check your spelling.
              </p>
            </div>
          ) : (
            <div className="results-list">
              {filteredResults.map((result) => (
                result.type === 'candidate' ? (
                  <div key={`candidate-${result.id}`} className="result-card candidate-card">
                    <div className="result-header">
                      <div className="result-avatar">
                        {result.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="result-info">
                        <h3 className="result-title">{result.name}</h3>
                        <p className="result-subtitle">{result.title}</p>
                        <div className="result-meta">
                          <span className="meta-item">📍 {result.location}</span>
                          <span className="meta-item">💼 {result.experience}</span>
                        </div>
                      </div>
                      <span className="result-badge candidate-badge">Candidate</span>
                    </div>
                    <div className="result-skills">
                      {result.skills.map((skill, idx) => (
                        <span key={idx} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                    <div className="result-footer">
                      <span className="resume-name">📄 {result.resumeName}</span>
                      <button className="btn-view">View Profile</button>
                    </div>
                  </div>
                ) : (
                  <div key={`job-${result.id}`} className="result-card job-card">
                    <div className="result-header">
                      <div className="result-icon">💼</div>
                      <div className="result-info">
                        <h3 className="result-title">{result.title}</h3>
                        <p className="result-subtitle">🏢 {result.company}</p>
                        <div className="result-meta">
                          <span className="meta-item">📍 {result.location}</span>
                          <span className="meta-item">👥 {result.applicants} applicants</span>
                          <span className="meta-item">⏰ {result.type}</span>
                        </div>
                      </div>
                      <span className="result-badge job-badge">Job</span>
                    </div>
                    <div className="result-skills">
                      {result.skills.map((skill, idx) => (
                        <span key={idx} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                    <div className="result-footer">
                      <button className="btn-view">View Job</button>
                    </div>
                  </div>
                )
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Search;
