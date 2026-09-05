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
              <Link to="/contact" className="btn-secondary">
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

      {/* Trusted By Section */}
      <section className="trusted-section">
        <p className="trusted-label">Trusted by leading companies worldwide</p>
        <div className="trusted-logos">
          <div className="company-logo">Google</div>
          <div className="company-logo">Microsoft</div>
          <div className="company-logo">Amazon</div>
          <div className="company-logo">TCS</div>
          <div className="company-logo">Infosys</div>
          <div className="company-logo">Deloitte</div>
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

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="section-header">
          <h2 className="section-title">What Recruiters Say</h2>
          <p className="section-subtitle">Trusted by HR professionals worldwide</p>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              "This platform has transformed our hiring process. We've reduced screening time by 80% and found better candidates faster."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">JD</div>
              <div className="author-info">
                <div className="author-name">Jessica Davis</div>
                <div className="author-position">HR Director, Tech Corp</div>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              "The AI-powered ranking is incredibly accurate. It's like having an expert recruiter working 24/7 for our team."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">MK</div>
              <div className="author-info">
                <div className="author-name">Michael Kumar</div>
                <div className="author-position">Talent Acquisition Lead, StartupX</div>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              "Best investment we've made in our recruitment process. The dashboard insights help us make data-driven hiring decisions."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">SL</div>
              <div className="author-info">
                <div className="author-name">Sarah Lee</div>
                <div className="author-position">Senior Recruiter, Global Solutions</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">Start Hiring Smarter Today</h2>
          <p className="cta-subtitle">
            Join thousands of companies using AI to find the perfect candidates
          </p>
          <div className="cta-buttons">
            <Link to="/upload-resume" className="btn-cta-primary">
              Upload Resume
            </Link>
            <Link to="/contact" className="btn-cta-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-column">
            <div className="footer-brand">
              <div className="footer-logo">
                <svg
                  className="footer-logo-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="url(#footerGradient1)" />
                  <path d="M2 17L12 22L22 17V12L12 17L2 12V17Z" fill="url(#footerGradient2)" />
                  <defs>
                    <linearGradient id="footerGradient1" x1="2" y1="2" x2="22" y2="12" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#4F46E5" />
                      <stop offset="1" stopColor="#7C3AED" />
                    </linearGradient>
                    <linearGradient id="footerGradient2" x1="2" y1="12" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#06B6D4" />
                      <stop offset="1" stopColor="#7C3AED" />
                    </linearGradient>
                  </defs>
                </svg>
                <span>AI Resume Screening</span>
              </div>
              <p className="footer-description">
                Streamline your hiring process with AI-powered resume screening and candidate ranking.
              </p>
            </div>
          </div>
          <div className="footer-column">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/dashboard">Features</Link></li>
              <li><Link to="/analytics">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-links">
              <li>📧 info@airesumescreening.com</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>📍 San Francisco, CA</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4 className="footer-heading">Follow Us</h4>
            <div className="social-links">
              <a href="#" className="social-link">LinkedIn</a>
              <a href="#" className="social-link">Twitter</a>
              <a href="#" className="social-link">Facebook</a>
              <a href="#" className="social-link">Instagram</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 AI Resume Screening System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
