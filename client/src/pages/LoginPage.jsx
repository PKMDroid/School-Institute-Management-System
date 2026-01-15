import React, { useState, useContext, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/UserContext';
import LoginForm from '../../components/Auth/LoginForm';
import styles from '../../styles/pages/LoginPageStyles';
// LoginPage.jsx - Login page component
export default
function LoginPage() {
  const { login, loading, error, setError } = useAuth();
  const [loginError, setLoginError] = useState('');

  const handleLogin = async (email, password) => {
    const success = await login(email, password);
    if (!success) {
      setLoginError('Login failed');
    }
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.landingContent}>
        <h1 style={styles.landingTitle}>📚 Institute Management System</h1>
        <p style={styles.landingSubtitle}>
          Manage courses, grades, and enrollments in one place
        </p>
      </div>
      <LoginForm
        onSubmit={handleLogin}
        loading={loading}
        error={loginError || error}
        onErrorDismiss={() => {
          setLoginError('');
          setError(null);
        }}
        />
      </div>
    );
  }