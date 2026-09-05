import { useState } from 'react';
import './Search.css';

function Search() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSearch = () => {
    // Search functionality not yet implemented
    // Will integrate with backend API when available
  };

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
                onClick={() => setSearchQuery('')}
              >
                ×
              </button>
            )}
            <button className="search-button" onClick={handleSearch}>
              Search
            </button>
          </div>
        </div>

        {/* Empty State */}
        <div className="search-results">
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3 className="empty-title">Search Feature Coming Soon</h3>
            <p className="empty-message">
              Advanced search functionality will be available once the backend API is implemented.
              <br />
              You'll be able to search candidates by name, skills, location, and more.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Search;
