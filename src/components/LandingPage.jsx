import React from 'react';
import './LandingPage.css';

const LandingPage = ({ onOpenAuth }) => {
  return (
    <div className="landing-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-content">
          <div className="logo">
            <div className="logo-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="32" height="32" rx="8" fill="url(#logoGradient)" />
                <path d="M9 16L14 11L19 16L14 21L9 16Z" fill="white" fillOpacity="0.9" />
                <path d="M19 16L24 11L29 16L24 21L19 16Z" fill="white" fillOpacity="0.6" />
                <defs>
                  <linearGradient id="logoGradient" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#3b82f6" />
                    <stop offset="1" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="logo-text">Nexify</span>
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#solutions">Solutions</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="nav-buttons">
            <button className="btn-outline" onClick={() => onOpenAuth('login')}>
              Sign In
            </button>
            <button className="btn-primary" onClick={() => onOpenAuth('signup')}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            AI-Powered Platform
          </div>
          <h1 className="hero-title">
            Next-Gen <span className="gradient-text">Authentication</span> & User Experience
          </h1>
          <p className="hero-description">
            Seamless, secure, and beautifully crafted authentication system for modern web applications.
            Join thousands of teams who trust Nexify.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary-large" onClick={() => onOpenAuth('signup')}>
              Start Free Trial <i className="arrow-icon">→</i>
            </button>
            <button className="btn-outline-large" onClick={() => onOpenAuth('login')}>
              Watch Demo
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Active Users</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-number">99.9%</span>
              <span className="stat-label">Uptime SLA</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Support</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <i className="fas fa-shield-alt"></i>
            <span>Secure Auth</span>
          </div>
          <div className="floating-card card-2">
            <i className="fas fa-rocket"></i>
            <span>Fast Setup</span>
          </div>
          <div className="floating-card card-3">
            <i className="fas fa-globe"></i>
            <span>Global Scale</span>
          </div>
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="section-header">
          <span className="section-tag">Why Choose Us</span>
          <h2>Enterprise-grade features</h2>
          <p>Everything you need to manage authentication and user access</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"><i className="fas fa-fingerprint"></i></div>
            <h3>Biometric Ready</h3>
            <p>Support for fingerprint, face recognition, and hardware keys.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><i className="fas fa-chart-line"></i></div>
            <h3>Analytics Dashboard</h3>
            <p>Real-time insights on user activity and authentication flows.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><i className="fas fa-code-branch"></i></div>
            <h3>SSO & Federation</h3>
            <p>Connect with Google, GitHub, Microsoft, and custom OAuth.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><i className="fas fa-shield-virus"></i></div>
            <h3>Zero Trust Security</h3>
            <p>End-to-end encryption and compliance with GDPR, SOC2.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="section-header">
          <span className="section-tag">Testimonials</span>
          <h2>Loved by developers & businesses</h2>
        </div>
        <div className="testimonial-grid">
          <div className="testimonial-card">
            <div className="quote-icon"><i className="fas fa-quote-left"></i></div>
            <p>"The authentication UI is incredibly polished. Saved us weeks of design work."</p>
            <div className="testimonial-author">
              <div className="avatar">MK</div>
              <div><strong>Michael K.</strong><br />CTO, TechFlow</div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="quote-icon"><i className="fas fa-quote-left"></i></div>
            <p>"Seamless integration and beautiful components. Our user engagement increased by 40%."</p>
            <div className="testimonial-author">
              <div className="avatar">SR</div>
              <div><strong>Sarah R.</strong><br />Product Lead</div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="quote-icon"><i className="fas fa-quote-left"></i></div>
            <p>"Best-in-class UI/UX for auth flows. Our team loves the flexibility."</p>
            <div className="testimonial-author">
              <div className="avatar">DJ</div>
              <div><strong>David J.</strong><br />Full Stack Dev</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-card">
          <h3>Ready to transform your authentication experience?</h3>
          <p>Join thousands of companies using Nexify for secure, scalable auth.</p>
          <button className="btn-cta" onClick={() => onOpenAuth('signup')}>
            Start Building <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">Nexify</div>
            <p>Modern authentication for the next generation.</p>
            <div className="social-icons">
              <i className="fab fa-twitter"></i>
              <i className="fab fa-github"></i>
              <i className="fab fa-linkedin"></i>
            </div>
          </div>
          <div className="footer-links">
            <div className="link-group">
              <h4>Product</h4>
              <a href="#">Features</a>
              <a href="#">Pricing</a>
              <a href="#">Security</a>
            </div>
            <div className="link-group">
              <h4>Resources</h4>
              <a href="#">Documentation</a>
              <a href="#">API Reference</a>
              <a href="#">Support</a>
            </div>
            <div className="link-group">
              <h4>Company</h4>
              <a href="#">About</a>
              <a href="#">Blog</a>
              <a href="#">Careers</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Nexify. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;