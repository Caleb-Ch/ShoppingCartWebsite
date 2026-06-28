import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthModal from './AuthModal';
import AdminAuth from './AdminAuth';
import './Navbar.css';

const Navbar = ({ currentUser, onLogout, onLoginSuccess, setAdminAuthenticated }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAdminAuthOpen, setIsAdminAuthOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState('login');
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  
  const userMenuRef = useRef(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogoClick = () => {
    navigate('/');
    setIsMenuOpen(false);
    setIsUserMenuOpen(false);
  };

  const handleLoginClick = () => {
    setAuthModalView('login');
    setIsAuthModalOpen(true);
    setIsMenuOpen(false);
    setIsUserMenuOpen(false);
  };

  const handleAdminClick = () => {
    setIsAdminAuthOpen(true);
    setIsMenuOpen(false);
    setIsUserMenuOpen(false);
  };

  const handleAuthModalClose = () => {
    setIsAuthModalOpen(false);
  };

  const handleAdminAuthClose = () => {
    setIsAdminAuthOpen(false);
  };

  const handleAuthSuccess = (user) => {
    onLoginSuccess(user);
    setIsAuthModalOpen(false);
    setIsUserMenuOpen(false);
  };

  const handleAdminAuthSuccess = () => {
    setIsAdminAuthOpen(false);
    setIsUserMenuOpen(false);
    
    if (setAdminAuthenticated) {
      setAdminAuthenticated(true);
    }
    
    navigate('/admin/products');
    console.log('Navigated to admin products page');
  };

  const handleLogout = () => {
    onLogout();
    setIsUserMenuOpen(false);
    navigate('/');
  };

  const handleProfileClick = () => {
    navigate('/profile');
    setIsMenuOpen(false);
    setIsUserMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-brand" onClick={handleLogoClick}>
            <div className="brand-logo clickable-logo">
              <span className="logo-icon">🍿</span>
              <span className="brand-name">SnackSip</span>
            </div>
            <div className="brand-tagline">Snack Happy, Sip Easy</div>
          </div>

          <button 
            className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
            {/* <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="nav-icon">🏠</span>
              Home
            </Link> */}
            <Link 
              to="/products" 
              className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="nav-icon">🛍️</span>
              Browse Products
            </Link>

            {currentUser ? (
              <>
                <Link 
                  to="/cart" 
                  className={`nav-link ${location.pathname === '/cart' ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="nav-icon">🛒</span>
                  Shopping Cart
                </Link>
                <Link 
                  to="/orders" 
                  className={`nav-link ${location.pathname === '/orders' ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="nav-icon">📦</span>
                  Order History
                </Link>
              </>
            ) : (
              <button 
                className="nav-link guest-action"
                onClick={handleLoginClick}
              >
                <span className="nav-icon">🔑</span>
                Login / Sign Up
              </button>
            )}
          </div>

          {currentUser && (
            <div className="navbar-user" ref={userMenuRef}>
              <div 
                className="user-info-dropdown-trigger"
                onClick={toggleUserMenu}
              >
                <div className="user-info">
                  <span className="user-greeting">Hello, </span>
                  <span className="user-name">{currentUser.userName}</span>
                </div>
                <span className={`dropdown-arrow ${isUserMenuOpen ? 'open' : ''}`}>
                  ▼
                </span>
              </div>

              <div className={`user-dropdown-menu ${isUserMenuOpen ? 'open' : ''}`}>
                <button 
                  className="dropdown-item profile-item"
                  onClick={handleProfileClick}
                >
                  <span className="dropdown-icon">👤</span>
                  <span className="dropdown-text">Edit Profile</span>
                </button>
                
                <button 
                  className="dropdown-item admin-item"
                  onClick={handleAdminClick}
                >
                  <span className="dropdown-icon">⚙️</span>
                  <span className="dropdown-text">Admin Access</span>
                </button>
                
                <div className="dropdown-divider"></div>
                
                <button 
                  className="dropdown-item logout-item"
                  onClick={handleLogout}
                >
                  <span className="dropdown-icon">🚪</span>
                  <span className="dropdown-text">Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={handleAuthModalClose}
        onLoginSuccess={handleAuthSuccess}
        defaultView={authModalView}
      />
      {isAdminAuthOpen && (
        <AdminAuth 
          onAuthSuccess={handleAdminAuthSuccess}
          onCancel={handleAdminAuthClose}
        />
      )}
    </>
  );
};

export default Navbar;