import React, { useState } from 'react';
import { userApi } from '../api';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLoginSuccess, switchToRegister }) => {
  const [loginData, setLoginData] = useState({ userName: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const user = await userApi.loginUser(loginData.userName, loginData.password);
      localStorage.setItem('currentUser', JSON.stringify(user));
      onLoginSuccess(user);
      navigate('/');
    } catch (error) {
      setError('Login failed! Please check your credentials and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>User Login</h2>
      <form onSubmit={handleLogin}>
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
        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <div className="auth-switch">
        <p>Don't have an account? <span onClick={switchToRegister} className="switch-link">Register now</span></p>
      </div>
    </div>
  );
};

export default Login;