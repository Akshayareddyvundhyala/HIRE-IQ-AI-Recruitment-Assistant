import React from 'react';
import RecruiterLayout from '../../../components/RecruiterLayout/RecruiterLayout';
import { Link } from 'react-router-dom';
import './Dashboard.css';

/**
 * Dashboard Page Component
 * Recruiter Dashboard with navigation and overview
 */
function Dashboard() {
  return (
    <RecruiterLayout>
      <div className="content-header">
        <h1 className="page-heading">Dashboard Overview</h1>
        <p className="page-subheading">Welcome back! Create jobs and manage candidates to get started.</p>
      </div>

      {/* Empty State */}
      <section className="empty-state-section">
        <div className="empty-state-card">
          <div className="empty-state-icon">📊</div>
          <h2>No Data Available Yet</h2>
          <p>Start by creating job descriptions to see your recruitment analytics.</p>
          <div className="empty-state-actions">
            <Link to="/job-description" className="btn-primary">
              📋 Create Job
            </Link>
          </div>
        </div>
      </section>
    </RecruiterLayout>
  );
}

export default Dashboard;
