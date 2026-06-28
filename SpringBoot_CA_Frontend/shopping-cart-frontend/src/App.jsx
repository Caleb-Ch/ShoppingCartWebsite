import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import AdminProducts from './pages/AdminProducts';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    
    const adminAuthStatus = sessionStorage.getItem('adminAuthenticated');
    if (adminAuthStatus === 'true') {
      setIsAdminAuthenticated(true);
    }
    
    setLoading(false);
  }, []);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    setAdminAuthenticated(false);
  };

  const setAdminAuthenticated = (status) => {
    if (status) {
      sessionStorage.setItem('adminAuthenticated', 'true');
      setIsAdminAuthenticated(true);
      console.log('Admin authentication set to true in App.jsx');
    } else {
      sessionStorage.removeItem('adminAuthenticated');
      setIsAdminAuthenticated(false);
      console.log('Admin authentication set to false in App.jsx');
    }
  };

  const checkAdminAuthenticated = () => {
    const sessionStatus = sessionStorage.getItem('adminAuthenticated') === 'true';
    const stateStatus = isAdminAuthenticated;
    
    console.log('Admin auth check - session:', sessionStatus, 'state:', stateStatus);
    
    return sessionStatus || stateStatus;
  };

  if (loading) {
    return <div className="app-loading">Loading...</div>;
  }

  return (
    <Router>
      <div className="app">
        <Navbar 
          currentUser={currentUser} 
          onLogout={handleLogout} 
          onLoginSuccess={handleLoginSuccess}
          setAdminAuthenticated={setAdminAuthenticated}
        />
        
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home currentUser={currentUser} onLoginSuccess={handleLoginSuccess} />} />
            <Route path="/products" element={<Products />} />
            
            <Route path="/cart" element={
              currentUser ? <Cart /> : <Navigate to="/" replace />
            } />
            <Route path="/orders" element={
              currentUser ? <Orders /> : <Navigate to="/" replace />
            } />
            <Route path="/profile" element={
              currentUser ? <Profile /> : <Navigate to="/" replace />
            } />
            
            <Route path="/admin/products" element={
              checkAdminAuthenticated() ? <AdminProducts setAdminAuthenticated={setAdminAuthenticated} /> : <Navigate to="/" replace />
            } />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;