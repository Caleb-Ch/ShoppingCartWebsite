import React, { useState } from 'react';
import { userApi } from '../api';
import './AuthModal.css';

const AuthModal = ({ isOpen, onClose, onLoginSuccess, defaultView = 'login' }) => {
  const [currentView, setCurrentView] = useState(defaultView); // 'login' or 'register'
  const [loginData, setLoginData] = useState({ userName: '', password: '' });
  const [registerData, setRegisterData] = useState({ 
    userName: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (isOpen) {
      setError('');
      setLoginData({ userName: '', password: '' });
      setRegisterData({ userName: '', email: '', password: '', confirmPassword: '' });
    }
  }, [isOpen, currentView]);

  React.useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const user = await userApi.loginUser(loginData.userName, loginData.password);
      localStorage.setItem('currentUser', JSON.stringify(user));
      onLoginSuccess(user);
      onClose();
    } catch (error) {
      setError('Login failed! Please check your credentials and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (registerData.password !== registerData.confirmPassword) {
        setError('The two passwords entered do not match');
        setLoading(false);
        return;
    }

    if (registerData.password.length < 6) {
        setError('Password must be at least 6 characters long');
        setLoading(false);
        return;
    }

    if (!registerData.email.trim()) {
        setError('Email cannot be empty');
        setLoading(false);
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registerData.email)) {
        setError('Please enter a valid email address');
        setLoading(false);
        return;
    }

    if (!registerData.userName.trim()) {
        setError('Username cannot be empty');
        setLoading(false);
        return;
    }

    if (registerData.userName.length < 3) {
        setError('Username must be at least 3 characters long');
        setLoading(false);
        return;
    }

    try {
        const usernameExists = await userApi.checkUsernameExists(registerData.userName);
        const emailExists = await userApi.checkEmailExists(registerData.email);

        if (usernameExists) {
            setError('Username already exists');
            setLoading(false);
            return;
        }
        if (emailExists) {
            setError('Email already exists');
            setLoading(false);
            return;
        }

        const user = await userApi.registerUser({
            userName: registerData.userName,
            email: registerData.email,
            password: registerData.password
        });

        localStorage.setItem('currentUser', JSON.stringify(user));
        onLoginSuccess(user);
        onClose();
    } catch (error) {
        setError('Registration failed: ' + error.message);
        setLoading(false);
    }
  };

  const switchToRegister = () => {
    setCurrentView('register');
    setError('');
  };

  const switchToLogin = () => {
    setCurrentView('login');
    setError('');
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="auth-modal-overlay" onClick={handleOverlayClick}>
      <div className="auth-modal">
        <button className="auth-modal-close" onClick={onClose}>×</button>
        
        <div className="auth-modal-header">
          <h2>{currentView === 'login' ? 'Welcome Back!' : 'Join SnackSip!'}</h2>
          <p>{currentView === 'login' ? 'Sign in to your account' : 'Create your account to start shopping'}</p>
        </div>

        <div className="auth-modal-body">
          {currentView === 'login' ? (
            <form onSubmit={handleLogin} className="auth-form">
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Username"
                  value={loginData.userName}
                  onChange={(e) => setLoginData({ ...loginData, userName: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="password"
                  placeholder="Password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  required
                />
              </div>
              {error && <div className="error-message">{error}</div>}
              <button type="submit" disabled={loading} className="auth-submit-btn">
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="auth-form">
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Username"
                  value={registerData.userName}
                  onChange={(e) => setRegisterData({ ...registerData, userName: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  placeholder="Email"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="password"
                  placeholder="Password"
                  value={registerData.password}
                  onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={registerData.confirmPassword}
                  onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                  required
                />
              </div>
              {error && <div className="error-message">{error}</div>}
              <button type="submit" disabled={loading} className="auth-submit-btn">
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>
          )}

          <div className="auth-modal-switch">
            {currentView === 'login' ? (
              <p>Don't have an account? <button onClick={switchToRegister} className="switch-link">Sign up now</button></p>
            ) : (
              <p>Already have an account? <button onClick={switchToLogin} className="switch-link">Sign in</button></p>
            )}
          </div>
        </div>

        <div className="auth-modal-footer">
          <p>By continuing, you agree to our Terms of Service and Privacy Policy</p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;