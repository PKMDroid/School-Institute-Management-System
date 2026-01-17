import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <h1>🎓 Institute Management System</h1>
      <div className="navbar-right">
        <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
          {user?.username} • <span style={{ color: 'var(--primary)' }}>{user?.role}</span>
        </span>
        <button onClick={logout} className="btn btn-secondary">
          Logout
        </button>
      </div>
    </nav>
  );
}
