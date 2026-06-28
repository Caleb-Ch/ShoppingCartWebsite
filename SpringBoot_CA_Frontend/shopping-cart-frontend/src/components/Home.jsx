import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthModal from './AuthModal';
import './Home.css';

const Home = ({ currentUser, onLoginSuccess }) => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState('login');

  const handleLoginClick = () => {
    setAuthModalView('login');
    setIsAuthModalOpen(true);
  };

  const handleRegisterClick = () => {
    setAuthModalView('register');
    setIsAuthModalOpen(true);
  };

  const handleAuthModalClose = () => {
    setIsAuthModalOpen(false);
  };

  const handleAuthSuccess = (user) => {
    onLoginSuccess(user);
    setIsAuthModalOpen(false);
  };

  return (
    <>
      <div className="home-container">
        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Delicious Moments, Instant Enjoyment
              </h1>
              <p className="hero-subtitle">
                Discover the most popular snacks and drinks, where every bite is full of surprise
              </p>
              <div className="hero-actions">
                <Link to="/products" className="cta-button primary">
                  Shop Now 🛒
                </Link>
                {!currentUser && (
                  <button className="cta-button secondary" onClick={handleLoginClick}>
                    Login 🔑
                  </button>
                )}
              </div>
            </div>
            <div className="hero-visual">
              <div className="floating-snacks">
                <div className="snack-item chip-bag">🍟</div>
                <div className="snack-item chocolate">🍫</div>
                <div className="snack-item soda-can">🥤</div>
                <div className="snack-item popcorn">🍿</div>
                <div className="snack-item candy">🍬</div>
              </div>
            </div>
          </div>
        </section>

        <section className="features-section">
          <div className="container">
            <h2 className="section-title">Why Choose SnackSip?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🚚</div>
                <h3>Fast Delivery</h3>
                <p>Delivered within 30 minutes after ordering, fresh to your hands</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🌟</div>
                <h3>Premium Quality</h3>
                <p>Strictly selected products to ensure the best taste and quality</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">💰</div>
                <h3>Great Value</h3>
                <p>Daily specials and new product launches for more savings</p>
              </div>
            </div>
          </div>
        </section>

        <section className="showcase-section">
          <div className="container">
            <h2 className="section-title">Popular Categories</h2>
            <div className="category-grid">
              <div className="category-card chips">
                <div className="category-icon">🍟</div>
                <h3>Chips & Crisps</h3>
                <p>Crispy and delicious, multiple flavor choices</p>
              </div>
              <div className="category-card chocolate">
                <div className="category-icon">🍫</div>
                <h3>Chocolate & Candy</h3>
                <p>Sweet treats to brighten your mood</p>
              </div>
              <div className="category-card drinks">
                <div className="category-icon">🥤</div>
                <h3>Drinks & Juices</h3>
                <p>Refreshing thirst quenchers, various options</p>
              </div>
              <div className="category-card biscuits">
                <div className="category-icon">🍪</div>
                <h3>Cookies & Pastries</h3>
                <p>Crispy and sweet, perfect for afternoon tea</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>
                {currentUser 
                  ? `Welcome back, ${currentUser.userName}! Ready to Continue Shopping?` 
                  : 'Ready to Start Your Flavor Journey?'}
              </h2>
              <p>
                {currentUser 
                  ? 'Discover new treats and restock your favorites' 
                  : 'Join us and discover more delightful treats'}
              </p>
              <div className="cta-buttons">
                {!currentUser && (
                  <button className="cta-button large primary" onClick={handleRegisterClick}>
                    Sign Up Now 🎉
                  </button>
                )}
                <Link to="/products" className="cta-button large secondary">
                  {currentUser ? 'Continue Shopping 🛒' : 'Browse Products 👀'}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <footer className="home-footer">
          <div className="footer-bottom">
            <p>&copy; 2025 SnackSip. Making life more delicious 🍭</p>
          </div>
        </footer>
      </div>

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={handleAuthModalClose}
        onLoginSuccess={handleAuthSuccess}
        defaultView={authModalView}
      />
    </>
  );
};

export default Home;