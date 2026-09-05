import React from 'react';
import './Loader.css';

/**
 * Loader Component
 * Loading spinner for async operations
 */
function Loader() {
  return (
    <div className="loader-container">
      <div className="loader"></div>
    </div>
  );
}

export default Loader;
