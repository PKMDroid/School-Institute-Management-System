<<<<<<< HEAD
import React, { useState, useContext, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/UserContext';
import LoginPage from './LoginPage';
import styles from '../../styles/pages/LandingPageStyles';
// LandingPage.jsx - Main landing page component
export default
function LandingPage() {
  const { user } = useAuth();

  if (!user) {
    return <LoginPage />;
  }

  // Redirect to appropriate dashboard based on role
  const dashboardUrl = `/${user.role}-dashboard`;
  
  return (
    <div style={styles.container}>
      <div style={styles.centerBox}>
        <h1>Welcome, {user.name}! 👋</h1>
        <p>Redirecting to your dashboard...</p>
        <p style={{ fontSize: '14px', color: '#666' }}>
          Role: <strong>{user.role.toUpperCase()}</strong>
        </p>
      </div>
    </div>
  );
}
=======
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      {/* Hero Section */}
      <nav style={{ 
        padding: '20px 40px', 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1 style={{ color: 'white', fontSize: '24px' }}>🎓 Institute Management</h1>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => navigate('/login')} className="btn btn-secondary">
            Login
          </button>
          <button onClick={() => navigate('/register')} className="btn btn-primary" style={{ background: 'white', color: '#667eea' }}>
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Content */}
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '100px 40px',
        textAlign: 'center',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '56px', fontWeight: '700', marginBottom: '24px', lineHeight: '1.2' }}>
          Modern Learning <br/> Management System
        </h1>
        <p style={{ fontSize: '20px', marginBottom: '40px', opacity: '0.95', maxWidth: '600px', margin: '0 auto 40px' }}>
          Streamline your educational institution with powerful course management, enrollment tracking, and grade submission tools.
        </p>
        <button 
          onClick={() => navigate('/register')} 
          className="btn btn-primary" 
          style={{ 
            background: 'white', 
            color: '#667eea', 
            padding: '16px 32px',
            fontSize: '18px',
            fontWeight: '600'
          }}
        >
          Start Your Journey →
        </button>
      </div>

      {/* Features Section */}
      <div style={{ 
        maxWidth: '1200px', 
        margin: '80px auto 0', 
        padding: '0 40px 100px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '32px'
      }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>👨‍🎓</div>
          <h3 style={{ marginBottom: '12px' }}>For Students</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Browse courses, enroll instantly, and track your academic progress in real-time.
          </p>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>👨‍🏫</div>
          <h3 style={{ marginBottom: '12px' }}>For Teachers</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Manage your courses, submit grades, and monitor student performance effortlessly.
          </p>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚙️</div>
          <h3 style={{ marginBottom: '12px' }}>For Admins</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Complete control over courses, enrollments, and user management from one dashboard.
          </p>
        </div>
      </div>
    </div>
  );
}
>>>>>>> Prince
