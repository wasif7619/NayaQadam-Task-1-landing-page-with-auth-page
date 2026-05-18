import React, { useState } from 'react';
import './AuthModal.css';

const AuthModal = ({ mode, onClose }) => {
  const [activeTab, setActiveTab] = useState(mode);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
        
        <div className="modal-header">
          <div className="auth-tabs">
            <button 
              className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`}
              onClick={() => setActiveTab('login')}
            >
              Sign In
            </button>
            <button 
              className={`tab-btn ${activeTab === 'signup' ? 'active' : ''}`}
              onClick={() => setActiveTab('signup')}
            >
              Create Account
            </button>
          </div>
        </div>

        <div className="modal-body">
          {activeTab === 'login' ? (
            <form className="auth-form">
              <div className="input-group">
                <label>Email address</label>
                <input type="email" placeholder="name@company.com" />
              </div>
              <div className="input-group">
                <label>Password</label>
                <input type="password" placeholder="••••••••" />
              </div>
              <div className="form-options">
                <label className="checkbox">
                  <input type="checkbox" /> Remember me
                </label>
                <a href="#" className="forgot-link">Forgot password?</a>
              </div>
              <button type="button" className="submit-btn">Sign in</button>
              <div className="divider">or continue with</div>
              <div className="social-login">
                <button className="social-btn"><i className="fab fa-google"></i> Google</button>
                <button className="social-btn"><i className="fab fa-github"></i> GitHub</button>
              </div>
            </form>
          ) : (
            <form className="auth-form">
              <div className="input-group">
                <label>Full name</label>
                <input type="text" placeholder="John Doe" />
              </div>
              <div className="input-group">
                <label>Email address</label>
                <input type="email" placeholder="hello@example.com" />
              </div>
              <div className="input-group">
                <label>Password</label>
                <input type="password" placeholder="Create a strong password" />
              </div>
              <button type="button" className="submit-btn">Create free account</button>
              <p className="terms-text">By signing up, you agree to our Terms and Privacy Policy.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;