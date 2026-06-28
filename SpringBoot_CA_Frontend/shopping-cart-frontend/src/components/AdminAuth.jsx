import React, { useState, useEffect } from 'react';
//author:Chen Jiale,Chen Hongbing
const AdminAuth = ({ onAuthSuccess, onCancel }) => {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);

  const ADMIN_PASSWORD = 'admin123';
  const MAX_ATTEMPTS = 3;

  useEffect(() => {
    if (error) {
      setError('');
    }
  }, [password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!password.trim()) {
      setError('Please enter admin password');
      return;
    }

    if (attempts >= MAX_ATTEMPTS) {
      setError(`Too many failed attempts, please try again later`);
      return;
    }

    setLoading(true);
    setError('');


    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem('adminAuthenticated', 'true');
      onAuthSuccess();
      console.log('Admin authenticated successfully');
    } else {
      console.log('Admin authentication failed');
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      const remaining = MAX_ATTEMPTS - newAttempts;
      setError(`Incorrect password${remaining > 0 ? `, ${remaining} attempts remaining` : ', too many attempts, please try again later'}`);
    }
    setLoading(false);
    setPassword('');

  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content admin-auth-modal">
        <div className="modal-header">
          <h2>Admin Authentication</h2>
          <button className="close-btn" onClick={onCancel}>×</button>
        </div>

        <div className="modal-body">
          <div className="auth-description">
            <div className="auth-icon">🔐</div>
            <h3>Admin Privileges Required</h3>
            <p>You are attempting to access system management functions. Please enter the admin password to continue.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="adminPassword">Admin Password</label>
              <input
                type="password"
                id="adminPassword"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter admin password"
                className="full-width-input"
                required
                autoFocus
                disabled={attempts >= MAX_ATTEMPTS}
              />
            </div>

            {error && (
              <div className={`error-message auth-error ${attempts >= MAX_ATTEMPTS ? 'auth-error-critical' : ''}`}>
                <span className="error-icon">
                  {attempts >= MAX_ATTEMPTS ? '🚫' : '⚠️'}
                </span>
                {error}
              </div>
            )}

            <div className="form-actions auth-actions">
              <button 
                type="button" 
                className="secondary-btn auth-cancel-btn"
                onClick={onCancel}
                disabled={loading}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="primary-btn auth-submit-btn"
                disabled={loading || !password.trim() || attempts >= MAX_ATTEMPTS}
              >
                {loading ? (
                  <>
                    <span className="loading-spinner-small"></span>
                    Verifying...
                  </>
                ) : (
                  attempts >= MAX_ATTEMPTS ? 'Locked' : 'Enter Admin Mode'
                )}
              </button>
            </div>
          </form>

          <div className="auth-footer">
            <p className="security-note">
              <small>💡 Security Tip: Ensure you are in a secure environment and do not share your password with others</small>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAuth;