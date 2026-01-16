import React, { useState } from 'react';

const LoginForm = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
      </div>
      <button type="submit">Login</button>
    </form>
  );
};

export default LoginForm;import React, { useState, useContext, useEffect, useCallback } from 'react';
import styles from '../../styles/components/Auth/LoginFormStyles';
import ErrorMessage from '../Common/ErrorMessage';
// LoginForm.jsx - Login form component
export default
function LoginForm({ onSubmit, loading, error, onErrorDismiss }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [formError, setFormError] = useState('');

  // Basic validation
  const validateForm = () => {
    if (!email) {
      setFormError('Email is required');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFormError('Please enter a valid email');
      return false;
    }
    if (!password) {
      setFormError('Password is required');
      return false;
    }
    if (password.length < 6) {
      setFormError('Password must be at least 6 characters');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    
    if (!validateForm()) {
      return;
    }

    await onSubmit(email, password);
  };

  return (
    <div style={styles.formContainer}>
      <div style={styles.formBox}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Login</h2>

        {(formError || error) && (
          <ErrorMessage
            message={formError || error}
            onDismiss={() => {
              setFormError('');
              onErrorDismiss?.();
            }}
          />
        )}

        <div style={styles.formGroup}>
          <label style={styles.label}>Select Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={styles.input}
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="admin">Admin</option>
          </select>
          <small style={styles.hint}>
            Select your role to see relevant test credentials
          </small>
        </div>

        <div style={styles.roleHint}>
          {role === 'student' && (
            <p>Demo: student@test.com / password123</p>
          )}
          {role === 'teacher' && (
            <p>Demo: teacher@test.com / password123</p>
          )}
          {role === 'admin' && (
            <p>Demo: admin@test.com / password123</p>
          )}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Email</label>
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setFormError('');
            }}
            style={styles.input}
            disabled={loading}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setFormError('');
            }}
            style={styles.input}
            disabled={loading}
          />
          <small style={styles.hint}>Min 6 characters</small>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            ...styles.submitBtn,
            opacity: loading ? 0.6 : 1,
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </div>
    </div>
  );
}