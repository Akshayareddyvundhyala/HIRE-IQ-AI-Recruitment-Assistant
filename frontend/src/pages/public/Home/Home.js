import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

/**
 * Home Page Component
 * Premium SaaS landing page for AI Resume Screening System
 * Inspired by Stripe, Vercel, Linear, and Notion
 */
function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Smart AI Resume Screening Platform
            </h1>
            <p className="hero-subtitle">
              Upload resumes, compare them with job descriptions, rank candidates using AI, and simplify your hiring process.
            </p>
            <div className="hero-buttons">
              <Link to="/register" className="btn-primary">
                Get Started
              </Link>
              <Link to="/" className="btn-secondary">
                Learn More
              </Link>
            </div>
          </div>

          {/* Dashboard Illustration */}
          <div className="hero-illustration">
            <div className="dashboard-card card-1">
              <div className="card-icon">📊</div>
              <div className="card-content">
                <div className="card-label">Resume Score</div>
                <div className="card-value">92%</div>
              </div>
            </div>
            <div className="dashboard-card card-2">
              <div className="card-icon">✓</div>
              <div className="card-content">
                <div className="card-label">Skills Matched</div>
                <div className="card-value">8/10</div>
              </div>
            </div>
            <div className="dashboard-card card-3">
              <div className="card-icon">🏆</div>
              <div className="card-content">
                <div className="card-label">Candidate Rank</div>
                <div className="card-value">#1</div>
              </div>
            </div>
            <div className="dashboard-card card-4">
              <div className="card-icon">⚡</div>
              <div className="card-content">
                <div className="card-label">ATS Score</div>
                <div className="card-value">95%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">Powerful Features</h2>
          <p className="section-subtitle">Everything you need to streamline your hiring process</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📤</div>
            <h3 className="feature-title">Resume Upload</h3>
            <p className="feature-description">
              Upload multiple resumes in PDF or Word format with drag-and-drop support.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3 className="feature-title">AI Resume Analysis</h3>
            <p className="feature-description">
              Advanced AI algorithms analyze resumes and extract key information automatically.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3 className="feature-title">ATS Score</h3>
            <p className="feature-description">
              Get instant ATS compatibility scores to optimize resume formatting.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3 className="feature-title">Skill Matching</h3>
            <p className="feature-description">
              Match candidate skills with job requirements using intelligent algorithms.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3 className="feature-title">Candidate Ranking</h3>
            <p className="feature-description">
              Rank candidates based on qualifications, experience, and job fit scores.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3 className="feature-title">Recruiter Dashboard</h3>
            <p className="feature-description">
              Comprehensive dashboard with analytics, insights, and reporting tools.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="section-header">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Simple and efficient process in four steps</p>
        </div>
        <div className="steps-container">
          <div className="step-card">
            <div className="step-number">1</div>
            <div className="step-icon">📄</div>
            <h3 className="step-title">Upload Resume</h3>
            <p className="step-description">
              Upload candidate resumes to the platform
            </p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step-card">
            <div className="step-number">2</div>
            <div className="step-icon">🔍</div>
            <h3 className="step-title">AI Analysis</h3>
            <p className="step-description">
              AI processes and extracts key information
            </p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step-card">
            <div className="step-number">3</div>
            <div className="step-icon">📋</div>
            <h3 className="step-title">Compare with Job</h3>
            <p className="step-description">
              Match resumes with job descriptions
            </p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step-card">
            <div className="step-number">4</div>
            <div className="step-icon">🏆</div>
            <h3 className="step-title">Get Ranking</h3>
            <p className="step-description">
              Receive ranked list of best candidates
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="section-header">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">The best solution for modern recruitment</p>
        </div>
        <div className="why-choose-grid">
          <div className="why-card">
            <div className="why-icon">⚡</div>
            <h3 className="why-title">Fast Screening</h3>
            <p className="why-description">
              Screen hundreds of resumes in minutes with AI-powered automation and instant results.
            </p>
          </div>
          <div className="why-card">
            <div className="why-icon">🎯</div>
            <h3 className="why-title">Accurate Matching</h3>
            <p className="why-description">
              Advanced algorithms ensure precise matching between candidates and job requirements.
            </p>
          </div>
          <div className="why-card">
            <div className="why-icon">📊</div>
            <h3 className="why-title">Easy Dashboard</h3>
            <p className="why-description">
              Intuitive interface with powerful analytics and reporting for better decision-making.
            </p>
          </div>
          <div className="why-card">
            <div className="why-icon">🔒</div>
            <h3 className="why-title">Secure Data</h3>
            <p className="why-description">
              Enterprise-grade security with encryption and compliance with data protection standards.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
