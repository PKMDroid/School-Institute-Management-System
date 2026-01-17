<<<<<<< HEAD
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
=======
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('admin@test.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const success = await login(email, password);
    
    if (!success) {
      setError('Invalid email or password');
    }
    
    setLoading(false);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px', margin: '20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>🎓 Welcome Back</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Sign in to your account</p>
        </div>

        {error && (
          <div className="alert alert-error">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@test.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '8px' }}
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={{ 
          marginTop: '24px', 
          padding: '16px', 
          background: 'var(--bg-secondary)', 
          borderRadius: 'var(--radius-md)',
          fontSize: '13px'
        }}>
          <p style={{ fontWeight: '600', marginBottom: '8px' }}>Demo Accounts:</p>
          <p>👤 Admin: admin@test.com / password123</p>
          <p>👤 Teacher: teacher@test.com / password123</p>
          <p>👤 Student: student@test.com / password123</p>
        </div>
      </div>
    </div>
  );
}
>>>>>>> Prince
