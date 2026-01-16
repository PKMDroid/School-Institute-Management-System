import React, { useState, useContext, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/UserContext'
import styles from '../../styles/components/Common/NavbarStyles';
// Navbar.jsx - Navigation bar component
export default
function Navbar({ currentRoute, onLogout, user }) {
  const getDashboardLink = () => {
    if (user?.role === 'admin') return '/admin';
    if (user?.role === 'teacher') return '/teacher';
    if (user?.role === 'student') return '/student';
    return '/';
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.navLeft}>
        <h1 style={{ margin: 0, cursor: 'pointer' }} onClick={() => window.location.href = '/'}>
          📚 Institute Management
        </h1>
      </div>

      <div style={styles.navMiddle}>
        <NavLink href={getDashboardLink()} label={`${user?.role.toUpperCase()} Dashboard`} />
      </div>

      <div style={styles.navRight}>
        <span style={styles.userInfo}>
          {user?.name} <span style={styles.roleBadge}>{user?.role}</span>
        </span>
        <button onClick={onLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>
    </nav>
  );
}

// NavLink component
function NavLink({ href, label }) {
  return (
    <a href={href} style={styles.navLink}>
      {label}
    </a>
  );
}