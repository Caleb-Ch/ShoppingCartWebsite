import React, { useState } from 'react';
import { userApi } from '../api';
import { useNavigate } from 'react-router-dom';

const Register = ({ onRegisterSuccess, switchToLogin }) => {
  const [formData, setFormData] = useState({ 
    userName: '', 
    email: '', 
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('The two passwords entered do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    try {
      const usernameExists = await userApi.checkUsernameExists(formData.userName);
      const emailExists = await userApi.checkEmailExists(formData.email);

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
        userName: formData.userName,
        email: formData.email,
        password: formData.password
      });

      localStorage.setItem('currentUser', JSON.stringify(user));
      onRegisterSuccess(user);
      navigate('/');
    } catch (error) {
      setError('Registration failed: ' + error.message);
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>User Registration</h2>
      <form onSubmit={handleRegister}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Username"
            value={formData.userName}
            onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="password"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            required
          />
        </div>
        {error && <div className="error-message">{error}</div>}
        <button type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
      <div className="auth-switch">
        <p>Already have an account? <span onClick={switchToLogin} className="switch-link">Log in</span></p>
      </div>
    </div>
  );
};

export default Register;