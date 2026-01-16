import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AppShell({ title, children }) {
  const { user, logout } = useAuth();

  return (
    <div className="page">
      <div className="card">
        <div className="topbar">
          <div>
            <h2 style={{ marginBottom: 6 }}>{title}</h2>
            {user && (
              <div className="badge">
                {user.username} • {user.role}
              </div>
            )}
          </div>

          <div className="navlinks">
            <Link to="/">Home</Link>
            {user ? (
              <>
                <Link to="/redirect">Dashboard</Link>
                <Link to="/students">Students</Link>
                <Link to="/teachers">Teachers</Link>
                <Link to="/classes">Classes</Link>
                <Link to="/grades">Grades</Link>
                <Link to="/transcripts">Transcripts</Link>
                <Link to="/profile">Profile</Link>
                <Link to="/settings">Settings</Link>
                <button className="secondary" onClick={logout}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}
          </div>
        </div>

        <hr />
        {children}
      </div>
    </div>
  );
}
