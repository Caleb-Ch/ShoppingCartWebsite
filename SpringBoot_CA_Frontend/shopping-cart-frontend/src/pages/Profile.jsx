import React, { useState, useEffect } from 'react';
import { userApi } from '../api';
import UserProfileForm from '../components/UserProfileForm';
import ChangePasswordForm from '../components/ChangePasswordForm';

const Profile = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const user = userApi.getCurrentUser();
    setCurrentUser(user);
  }, []);

  const handleProfileUpdateSuccess = (updatedUser) => {
    setCurrentUser(updatedUser);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handlePasswordChangeSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  if (!currentUser) {
    return (
      <div className="page">
        <h1>User Information</h1>
        <div className="error-message">Please log in first</div>
      </div>
    );
  }

  return (
    <div className="page profile-page">
      <h1>User Information</h1>
      
      {showSuccess && (
        <div className="success-banner">
          Operation successful!
        </div>
      )}

      <div className="profile-container">
        <div className="profile-overview">
          <div className="user-avatar">
            <div className="avatar-placeholder">
              {currentUser.userName ? currentUser.userName.charAt(0).toUpperCase() : 'U'}
            </div>
          </div>
          <div className="user-info">
            <h2>{currentUser.userName}</h2>
            <p style={{ color: 'white' }}>Email: {currentUser.email}</p>
            <p style={{ color: 'white' }}>User ID: {currentUser.userId}</p>
          </div>
        </div>

        <div className="profile-tabs">
          <button
            className={`tab-button ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            Edit Profile
          </button>
          <button
            className={`tab-button ${activeTab === 'password' ? 'active' : ''}`}
            onClick={() => setActiveTab('password')}
          >
            Change Password
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'profile' && (
            <UserProfileForm
              onUpdateSuccess={handleProfileUpdateSuccess}
              onCancel={() => setActiveTab('profile')}
            />
          )}
          
          {activeTab === 'password' && (
            <ChangePasswordForm
              onSuccess={handlePasswordChangeSuccess}
              onCancel={() => setActiveTab('profile')}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;