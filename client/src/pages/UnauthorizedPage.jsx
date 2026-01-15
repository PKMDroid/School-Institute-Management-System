import React, { useState, useContext, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/UserContext';
import styles from '../../styles/pages/UnauthorizedPageStyles';
// UnauthorizedPage.jsx - Page displayed for unauthorized access
export default
function UnauthorizedPage({ userRole }) {
  const { logout } = useAuth();

  return (
    <div style={styles.container}>
      <div style={styles.centerBox}>
        <h1>❌ Access Denied</h1>
        <p>You are logged in as <strong>{userRole}</strong></p>
        <p>You don't have permission to access this page.</p>
        <button onClick={logout} style={styles.primaryBtn}>
          Logout & Try Another Account
        </button>
      </div>
    </div>
  );
}