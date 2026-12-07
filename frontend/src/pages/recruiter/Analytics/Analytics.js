import React, { useState, useEffect } from 'react';
import RecruiterLayout from '../../../components/RecruiterLayout/RecruiterLayout';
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
      <RecruiterLayout>
        <div className="analytics-loading">
          <div className="loader"></div>
          <p>Loading analytics...</p>
        </div>
      </RecruiterLayout>
    );
  }

  if (error) {
    return (
      <RecruiterLayout>
        <div className="analytics-error">
          <p>❌ {error}</p>
          <button className="btn-retry" onClick={fetchAnalytics}>Retry</button>
        </div>
      </RecruiterLayout>
    );
  }

  if (!analyticsData) {
    return (
      <RecruiterLayout>
        <div className="analytics-error">
          <p>No analytics data available</p>
        </div>
      </RecruiterLayout>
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
    try {
      // Prepare CSV data
      const csvData = [
        ['AI Resume Screening - Analytics Report'],
        [`Generated on: ${new Date().toLocaleString()}`],
        [`Time Period: ${timeFilter}`],
        [],
        ['Metric', 'Value'],
        ['Total Candidates', analyticsData.total_candidates || 0],
        ['Total Recruiters', analyticsData.total_recruiters || 0],
        ['Total Jobs', analyticsData.total_jobs || 0],
        ['Total Applications', analyticsData.total_applications || 0],
        ['Shortlisted', analyticsData.shortlisted || 0],
        ['Rejected', analyticsData.rejected || 0],
        ['Average Match Score', `${analyticsData.average_match_score?.toFixed(2) || 0}%`],
        ['Average ATS Score', `${analyticsData.average_ats_score?.toFixed(2) || 0}%`],
      ];

      // Convert to CSV string
      const csvContent = csvData.map(row => row.join(',')).join('\n');
      
      // Create blob and download
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      
      link.setAttribute('href', url);
      link.setAttribute('download', `analytics_report_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Show success message
      alert('✅ Analytics report exported successfully!');
    } catch (error) {
      console.error('Export error:', error);
      alert('❌ Failed to export report. Please try again.');
    }
  };

  return (
    <RecruiterLayout>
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
    </RecruiterLayout>
  );
}

export default Analytics;
