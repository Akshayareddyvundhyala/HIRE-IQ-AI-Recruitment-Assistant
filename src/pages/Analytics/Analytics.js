import React, { useState } from 'react';
import './Analytics.css';

/**
 * Analytics Dashboard Component
 * Comprehensive analytics and reporting dashboard
 */
function Analytics() {
  const [timeFilter, setTimeFilter] = useState('30days');

  // Overview Cards Data
  const overviewCards = [
    {
      icon: '📄',
      number: '3,847',
      title: 'Total Applications',
      description: 'All applications received',
      change: '+12.5%',
      trend: 'up',
      color: '#4F46E5'
    },
    {
      icon: '✅',
      number: '342',
      title: 'Total Hired',
      description: 'Successfully hired',
      change: '+8.9%',
      trend: 'up',
      color: '#10B981'
    },
    {
      icon: '❌',
      number: '1,847',
      title: 'Rejected',
      description: 'Did not qualify',
      change: '+5.2%',
      trend: 'up',
      color: '#EF4444'
    },
    {
      icon: '⏳',
      number: '1,658',
      title: 'Pending',
      description: 'Under review',
      change: '-3.1%',
      trend: 'down',
      color: '#F59E0B'
    },
    {
      icon: '📊',
      number: '84.5%',
      title: 'Average ATS Score',
      description: 'Overall match rate',
      change: '+2.3%',
      trend: 'up',
      color: '#06B6D4'
    },
    {
      icon: '🎯',
      number: '92.7%',
      title: 'AI Accuracy',
      description: 'Prediction accuracy',
      change: '+1.8%',
      trend: 'up',
      color: '#8B5CF6'
    }
  ];

  // Monthly Hiring Statistics (Last 12 months)
  const monthlyHiring = [
    { month: 'Jan', hired: 25, applications: 320 },
    { month: 'Feb', hired: 32, applications: 380 },
    { month: 'Mar', hired: 28, applications: 350 },
    { month: 'Apr', hired: 35, applications: 420 },
    { month: 'May', hired: 42, applications: 480 },
    { month: 'Jun', hired: 38, applications: 450 },
    { month: 'Jul', hired: 45, applications: 520 },
    { month: 'Aug', hired: 40, applications: 490 },
    { month: 'Sep', hired: 48, applications: 540 },
    { month: 'Oct', hired: 52, applications: 580 },
    { month: 'Nov', hired: 47, applications: 560 },
    { month: 'Dec', hired: 50, applications: 600 }
  ];

  // Resume Upload Statistics (Last 7 days)
  const resumeUploads = [
    { day: 'Mon', count: 68 },
    { day: 'Tue', count: 85 },
    { day: 'Wed', count: 52 },
    { day: 'Thu', count: 95 },
    { day: 'Fri', count: 78 },
    { day: 'Sat', count: 42 },
    { day: 'Sun', count: 35 }
  ];

  // Top Skills Data
  const topSkills = [
    { skill: 'JavaScript', count: 1234, percentage: 95 },
    { skill: 'React', count: 1089, percentage: 84 },
    { skill: 'Python', count: 987, percentage: 76 },
    { skill: 'Node.js', count: 876, percentage: 67 },
    { skill: 'AWS', count: 765, percentage: 59 },
    { skill: 'Docker', count: 654, percentage: 50 },
    { skill: 'MongoDB', count: 543, percentage: 42 },
    { skill: 'TypeScript', count: 489, percentage: 38 }
  ];

  // Candidate Distribution
  const candidateDistribution = [
    { status: 'Shortlisted', count: 342, percentage: 34, color: '#4F46E5' },
    { status: 'Rejected', count: 289, percentage: 29, color: '#EF4444' },
    { status: 'Pending', count: 198, percentage: 20, color: '#F59E0B' },
    { status: 'Interview', count: 123, percentage: 12, color: '#06B6D4' },
    { status: 'Hired', count: 48, percentage: 5, color: '#10B981' }
  ];

  // Hiring Funnel
  const hiringFunnel = [
    { stage: 'Applications', count: 3847, percentage: 100 },
    { stage: 'Screened', count: 1923, percentage: 50 },
    { stage: 'Shortlisted', count: 769, percentage: 20 },
    { stage: 'Interviewed', count: 384, percentage: 10 },
    { stage: 'Offered', count: 115, percentage: 3 },
    { stage: 'Hired', count: 89, percentage: 2.3 }
  ];

  // Department-wise Hiring
  const departmentHiring = [
    { department: 'Engineering', hired: 125, icon: '💻', color: '#4F46E5' },
    { department: 'Marketing', hired: 68, icon: '📊', color: '#10B981' },
    { department: 'Sales', hired: 54, icon: '💼', color: '#F59E0B' },
    { department: 'Design', hired: 42, icon: '🎨', color: '#8B5CF6' },
    { department: 'Product', hired: 38, icon: '🚀', color: '#06B6D4' },
    { department: 'HR', hired: 15, icon: '👥', color: '#EF4444' }
  ];

  // Recruiter Performance
  const recruiterPerformance = [
    { name: 'Sarah Mitchell', reviewed: 456, shortlisted: 123, hired: 42, successRate: 32.5, avgTime: 4.2 },
    { name: 'Michael Chen', reviewed: 398, shortlisted: 108, hired: 38, successRate: 28.7, avgTime: 5.1 },
    { name: 'Emily Rodriguez', reviewed: 342, shortlisted: 95, hired: 32, successRate: 27.8, avgTime: 4.8 },
    { name: 'James Wilson', reviewed: 289, shortlisted: 82, hired: 28, successRate: 28.4, avgTime: 5.5 },
    { name: 'Lisa Thompson', reviewed: 256, shortlisted: 71, hired: 24, successRate: 28.2, avgTime: 4.9 }
  ];

  // Recent Reports
  const recentReports = [
    { name: 'Q4 Hiring Report', date: '2024-01-15', type: 'Quarterly', size: '2.4 MB' },
    { name: 'December Analytics', date: '2024-01-01', type: 'Monthly', size: '1.8 MB' },
    { name: 'Year End Summary 2023', date: '2023-12-31', type: 'Annual', size: '5.2 MB' },
    { name: 'Engineering Department Report', date: '2023-12-28', type: 'Department', size: '1.2 MB' }
  ];

  const handleExportReport = () => {
    alert('Exporting comprehensive analytics report... (UI only)');
  };

  const handleDownloadReport = (reportName) => {
    alert(`Downloading ${reportName}... (UI only)`);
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
                <span className={`card-change ${card.trend}`}>
                  {card.trend === 'up' ? '↑' : '↓'} {card.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Charts Row 1 */}
      <div className="charts-row">
        {/* Monthly Hiring Statistics */}
        <div className="chart-card large">
          <div className="chart-header">
            <h3>Monthly Hiring Statistics</h3>
            <div className="chart-legend-inline">
              <span><span className="legend-dot hired"></span>Hired</span>
              <span><span className="legend-dot applications"></span>Applications</span>
            </div>
          </div>
          <div className="line-chart">
            {monthlyHiring.map((data, index) => {
              const maxHired = Math.max(...monthlyHiring.map(d => d.hired));
              const hiredHeight = (data.hired / maxHired) * 100;
              return (
                <div key={index} className="line-chart-item">
                  <div className="line-chart-bar-group">
                    <div 
                      className="line-chart-bar hired" 
                      style={{ height: `${hiredHeight}%` }}
                      title={`${data.hired} hired`}
                    ></div>
                  </div>
                  <span className="line-chart-label">{data.month}</span>
                  <span className="line-chart-value">{data.hired}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Resume Upload Statistics */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Resume Upload Statistics</h3>
            <p className="chart-subtitle">Last 7 days</p>
          </div>
          <div className="bar-chart-vertical">
            {resumeUploads.map((data, index) => {
              const maxCount = Math.max(...resumeUploads.map(d => d.count));
              const height = (data.count / maxCount) * 100;
              return (
                <div key={index} className="bar-item">
                  <div className="bar-wrapper">
                    <div 
                      className="bar-fill" 
                      style={{ height: `${height}%` }}
                    >
                      <span className="bar-value">{data.count}</span>
                    </div>
                  </div>
                  <span className="bar-label">{data.day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="charts-row">
        {/* Top Skills Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Top Skills</h3>
            <p className="chart-subtitle">Most in-demand skills</p>
          </div>
          <div className="skills-chart">
            {topSkills.map((skill, index) => (
              <div key={index} className="skill-chart-item">
                <div className="skill-chart-info">
                  <span className="skill-chart-name">{skill.skill}</span>
                  <span className="skill-chart-count">{skill.count}</span>
                </div>
                <div className="skill-chart-bar">
                  <div 
                    className="skill-chart-progress" 
                    style={{ width: `${skill.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Candidate Distribution */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Candidate Distribution</h3>
            <p className="chart-subtitle">By status</p>
          </div>
          <div className="donut-chart-container">
            <div className="donut-chart">
              {candidateDistribution.map((item, index) => {
                const offset = candidateDistribution
                  .slice(0, index)
                  .reduce((sum, curr) => sum + curr.percentage, 0);
                return (
                  <div
                    key={index}
                    className="donut-segment"
                    style={{
                      background: `conic-gradient(${item.color} ${offset}% ${offset + item.percentage}%, transparent ${offset + item.percentage}%)`
                    }}
                  ></div>
                );
              })}
              <div className="donut-center">
                <span className="donut-total">1,000</span>
                <span className="donut-label">Total</span>
              </div>
            </div>
            <div className="donut-legend">
              {candidateDistribution.map((item, index) => (
                <div key={index} className="legend-item">
                  <span className="legend-dot" style={{ background: item.color }}></span>
                  <span className="legend-text">{item.status}</span>
                  <span className="legend-value">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row 3 */}
      <div className="charts-row">
        {/* Hiring Funnel */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Hiring Funnel</h3>
            <p className="chart-subtitle">Conversion at each stage</p>
          </div>
          <div className="funnel-chart">
            {hiringFunnel.map((stage, index) => (
              <div 
                key={index} 
                className="funnel-stage"
                style={{ width: `${stage.percentage}%` }}
              >
                <div className="funnel-bar">
                  <span className="funnel-label">{stage.stage}</span>
                  <span className="funnel-count">{stage.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Department-wise Hiring */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Department-wise Hiring</h3>
            <p className="chart-subtitle">Total hires by department</p>
          </div>
          <div className="department-chart">
            {departmentHiring.map((dept, index) => {
              const maxHired = Math.max(...departmentHiring.map(d => d.hired));
              const width = (dept.hired / maxHired) * 100;
              return (
                <div key={index} className="department-item">
                  <div className="department-header">
                    <span className="department-icon">{dept.icon}</span>
                    <span className="department-name">{dept.department}</span>
                    <span className="department-count">{dept.hired}</span>
                  </div>
                  <div className="department-bar">
                    <div 
                      className="department-progress" 
                      style={{ 
                        width: `${width}%`,
                        background: dept.color
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recruiter Performance Table */}
      <section className="performance-section">
        <div className="section-header">
          <h3>Recruiter Performance</h3>
          <button className="btn-secondary">View All</button>
        </div>
        <div className="performance-table-wrapper">
          <table className="performance-table">
            <thead>
              <tr>
                <th>Recruiter</th>
                <th>Resumes Reviewed</th>
                <th>Shortlisted</th>
                <th>Hired</th>
                <th>Success Rate</th>
                <th>Avg. Time (Days)</th>
              </tr>
            </thead>
            <tbody>
              {recruiterPerformance.map((recruiter, index) => (
                <tr key={index}>
                  <td>
                    <div className="recruiter-cell">
                      <div className="recruiter-avatar">
                        {recruiter.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span>{recruiter.name}</span>
                    </div>
                  </td>
                  <td>{recruiter.reviewed}</td>
                  <td>{recruiter.shortlisted}</td>
                  <td>{recruiter.hired}</td>
                  <td>
                    <span className={`success-rate ${recruiter.successRate >= 30 ? 'high' : 'medium'}`}>
                      {recruiter.successRate}%
                    </span>
                  </td>
                  <td>{recruiter.avgTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Reports */}
      <section className="reports-section">
        <div className="section-header">
          <h3>Recent Reports</h3>
        </div>
        <div className="reports-grid">
          {recentReports.map((report, index) => (
            <div key={index} className="report-card">
              <div className="report-icon">📄</div>
              <div className="report-info">
                <h4>{report.name}</h4>
                <div className="report-meta">
                  <span className="report-type">{report.type}</span>
                  <span className="report-date">{report.date}</span>
                  <span className="report-size">{report.size}</span>
                </div>
              </div>
              <button 
                className="report-download" 
                onClick={() => handleDownloadReport(report.name)}
                title="Download"
              >
                📥
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Analytics;
