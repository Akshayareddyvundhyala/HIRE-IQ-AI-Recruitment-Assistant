import React, { useState, useEffect } from 'react';
import './Analytics.css';
import { getAnalyticsOverview } from '../../../services/analyticsService';

/**
 * Analytics Dashboard Component
 * Comprehensive analytics and reporting dashboard
 */
function Analytics() {
  const [timeFilter, setTimeFilter] = useState('30days');
  const [loading, setLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getAnalyticsOverview();
      if (response.success) {
        setAnalyticsData(response.data);
      } else {
        setError(response.error || 'Failed to fetch analytics');
      }
    } catch (err) {
      setError('Failed to fetch analytics data');
      console.error('Analytics fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="analytics-page">
        <div className="analytics-loading">
          <div className="loader"></div>
          <p>Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="analytics-page">
        <div className="analytics-error">
          <p>❌ {error}</p>
          <button className="btn-retry" onClick={fetchAnalytics}>Retry</button>
        </div>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="analytics-page">
        <div className="analytics-error">
          <p>No analytics data available</p>
        </div>
      </div>
    );
  }

  // Overview Cards Data from backend
  const overviewCards = [
    {
      icon: '👥',
      number: analyticsData.total_candidates || 0,
      title: 'Total Candidates',
      description: 'All registered candidates',
      color: '#4F46E5'
    },
    {
      icon: '🏢',
      number: analyticsData.total_recruiters || 0,
      title: 'Total Recruiters',
      description: 'Active recruiters',
      color: '#10B981'
    },
    {
      icon: '💼',
      number: analyticsData.total_jobs || 0,
      title: 'Total Jobs',
      description: 'Open positions',
      color: '#F59E0B'
    },
    {
      icon: '📄',
      number: analyticsData.total_applications || 0,
      title: 'Total Applications',
      description: 'All applications received',
      color: '#06B6D4'
    },
    {
      icon: '✅',
      number: analyticsData.shortlisted || 0,
      title: 'Shortlisted',
      description: 'Candidates shortlisted',
      color: '#10B981'
    },
    {
      icon: '❌',
      number: analyticsData.rejected || 0,
      title: 'Rejected',
      description: 'Applications rejected',
      color: '#EF4444'
    },
    {
      icon: '📊',
      number: analyticsData.average_match_score?.toFixed(1) || '0.0',
      title: 'Avg Match Score',
      description: 'Average match rate',
      color: '#8B5CF6'
    },
    {
      icon: '🎯',
      number: analyticsData.average_ats_score?.toFixed(1) || '0.0',
      title: 'Avg ATS Score',
      description: 'Average ATS rating',
      color: '#EC4899'
    }
  ];

  const handleExportReport = () => {
    alert('Exporting comprehensive analytics report... (Feature coming soon)');
  };

  return (
    <div className="analytics-page">
      {/* Page Header */}
      <div className="analytics-header">
        <div>
          <h1>Analytics & Insights</h1>
          <p className="analytics-subtitle">Track recruitment performance and hiring metrics</p>
        </div>
        <div className="header-actions">
          <select 
            className="time-filter" 
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="12months">Last 12 Months</option>
          </select>
          <button className="btn-export" onClick={handleExportReport}>
            <span className="btn-icon">📥</span>
            Export Report
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <section className="overview-section">
        <div className="overview-grid">
          {overviewCards.map((card, index) => (
            <div key={index} className="overview-card">
              <div className="card-icon" style={{ background: card.color }}>
                {card.icon}
              </div>
              <div className="card-content">
                <h3 className="card-number">{card.number}</h3>
                <p className="card-title">{card.title}</p>
                <p className="card-description">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Summary Section */}
      <section className="summary-section">
        <div className="summary-card">
          <h3>📈 Platform Summary</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="summary-label">Total Users</span>
              <span className="summary-value">
                {(analyticsData.total_candidates + analyticsData.total_recruiters) || 0}
              </span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Active Jobs</span>
              <span className="summary-value">{analyticsData.total_jobs || 0}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Pending Review</span>
              <span className="summary-value">
                {(analyticsData.total_applications - analyticsData.shortlisted - analyticsData.rejected) || 0}
              </span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Success Rate</span>
              <span className="summary-value">
                {analyticsData.total_applications > 0 
                  ? ((analyticsData.shortlisted / analyticsData.total_applications) * 100).toFixed(1) 
                  : '0.0'}%
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Analytics;
