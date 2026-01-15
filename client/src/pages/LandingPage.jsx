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