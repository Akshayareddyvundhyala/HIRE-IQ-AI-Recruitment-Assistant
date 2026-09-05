import React, { useState } from 'react';
import './Contact.css';

/**
 * Contact Page Component
 * Contact information and support
 */
function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      {/* Header */}
      <div className="contact-header">
        <h1>Get in Touch</h1>
        <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      </div>

      <div className="contact-content">
        {/* Contact Form */}
        <div className="contact-form-section">
          <div className="form-card">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more about your inquiry..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn-primary">
                <span className="icon">📧</span>
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Contact Information */}
        <div className="contact-info-section">
          {/* Contact Cards */}
          <div className="info-card">
            <div className="info-icon" style={{background: 'linear-gradient(135deg, #4F46E5, #7C3AED)'}}>
              📧
            </div>
            <div className="info-content">
              <h3>Email</h3>
              <p>Our team is here to help</p>
              <a href="mailto:support@resumematcher.com">support@resumematcher.com</a>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon" style={{background: 'linear-gradient(135deg, #10B981, #059669)'}}>
              📱
            </div>
            <div className="info-content">
              <h3>Phone</h3>
              <p>Mon-Fri from 9am to 6pm</p>
              <a href="tel:+15551234567">+1 (555) 123-4567</a>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon" style={{background: 'linear-gradient(135deg, #06B6D4, #3B82F6)'}}>
              📍
            </div>
            <div className="info-content">
              <h3>Office</h3>
              <p>Visit our headquarters</p>
              <address>123 Tech Street<br />San Francisco, CA 94102</address>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon" style={{background: 'linear-gradient(135deg, #F59E0B, #D97706)'}}>
              💬
            </div>
            <div className="info-content">
              <h3>Live Chat</h3>
              <p>Available 24/7</p>
              <button className="chat-link">Start Chat</button>
            </div>
          </div>

          {/* Social Media */}
          <div className="social-section">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="#" className="social-link" style={{background: '#1DA1F2'}}>
                <span>🐦</span>
              </a>
              <a href="#" className="social-link" style={{background: '#0077B5'}}>
                <span>💼</span>
              </a>
              <a href="#" className="social-link" style={{background: '#333'}}>
                <span>📱</span>
              </a>
              <a href="#" className="social-link" style={{background: '#E4405F'}}>
                <span>📷</span>
              </a>
            </div>
          </div>

          {/* FAQ Quick Links */}
          <div className="faq-section">
            <h3>Quick Help</h3>
            <div className="faq-links">
              <a href="#" className="faq-link">
                <span className="faq-icon">❓</span>
                <span>FAQ</span>
              </a>
              <a href="#" className="faq-link">
                <span className="faq-icon">📖</span>
                <span>Documentation</span>
              </a>
              <a href="#" className="faq-link">
                <span className="faq-icon">🎥</span>
                <span>Video Tutorials</span>
              </a>
              <a href="#" className="faq-link">
                <span className="faq-icon">🛠️</span>
                <span>Support Center</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="map-section">
        <div className="map-placeholder">
          <span className="map-icon">🗺️</span>
          <p>Office Location</p>
          <p className="map-address">123 Tech Street, San Francisco, CA 94102</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
