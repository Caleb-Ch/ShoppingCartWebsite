import React, { useState, useEffect } from 'react';
import { userApi } from '../api';

const UserProfileForm = ({ onUpdateSuccess }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    userName: '',
    email: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const user = userApi.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setFormData({
        userName: user.userName || '',
        email: user.email || '',
      });
    }
  }, []);

  const validateForm = async () => {
    const newErrors = {};

    if (!formData.userName.trim()) {
      newErrors.userName = 'Username cannot be empty';
    } else if (formData.userName.length < 3) {
      newErrors.userName = 'Username must be at least 3 characters long';
    } else {
      try {
        const isAvailable = await userApi.checkUsernameAvailable(formData.userName, currentUser.userId);
        if (!isAvailable) {
          newErrors.userName = 'Username already exists';
        }
      } catch (error) {
        newErrors.userName = 'Error checking username';
      }
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email cannot be empty';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    } else {
      try {
        const isAvailable = await userApi.checkEmailAvailable(formData.email, currentUser.userId);
        if (!isAvailable) {
          newErrors.email = 'Email already exists';
        }
      } catch (error) {
        newErrors.email = 'Error checking email';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    if (successMessage) {
      setSuccessMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!currentUser) {
      setErrors({ submit: 'User not logged in' });
      return;
    }
    
    setLoading(true);
    setSuccessMessage('');

    const isValid = await validateForm();
    if (!isValid) {
      setLoading(false);
      return;
    }

    try {
      const updatedUser = await userApi.updateUser(currentUser.userId, formData);

      const newUserData = {
        ...currentUser,
        ...updatedUser
      };
      userApi.updateLocalUser(newUserData);
      
      setSuccessMessage('User information updated successfully!');

      if (onUpdateSuccess) {
        onUpdateSuccess(newUserData);
      }

      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
      
    } catch (error) {
      setErrors({ submit: 'Error updating: ' + error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    if (currentUser) {
      setFormData({
        userName: currentUser.userName || '',
        email: currentUser.email || '',
      });
    }
    setErrors({});
    setSuccessMessage('');
  };

  if (!currentUser) {
    return (
      <div className="user-profile-form">
        <div className="error-message">Please log in first</div>
      </div>
    );
  }

  return (
    <div className="user-profile-form">
      <h2>Edit Profile</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="userName">Username *</label>
          <input
            type="text"
            id="userName"
            name="userName"
            value={formData.userName}
            onChange={handleInputChange}
            className={errors.userName ? 'error' : ''}
            disabled={loading}
          />
          {errors.userName && <span className="error-text">{errors.userName}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className={errors.email ? 'error' : ''}
            disabled={loading}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        {errors.submit && (
          <div className="error-message submit-error">
            {errors.submit}
          </div>
        )}

        {successMessage && (
          <div className="success-message">
            {successMessage}
          </div>
        )}

        <div className="form-actions">
          <button
            type="button"
            onClick={handleReset}
            className="secondary-btn"
            disabled={loading}
          >
            Reset
          </button>
          <button
            type="submit"
            disabled={loading}
            className="primary-btn"
          >
            {loading ? 'Updating...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserProfileForm;