import React from "react";
import { Link, useNavigate } from "react-router-dom";
import AppShell from "../components/common/AppShell";
import { useAuth } from "../context/AuthContext";

export default function Landing() {
  const { isAuthed, user } = useAuth();
  const navigate = useNavigate();

  function goToDashboard() {
    navigate("/redirect");
  }

  return (
    <AppShell title="School Institute Management System">
      <p className="small" style={{ maxWidth: 720 }}>
      </p>

      <div
        style={{
          display: "flex",
          gap: 12,
          marginTop: 16,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        {!isAuthed && (
          <>
            <Link to="/login">
              <button>Login</button>
            </Link>
            <Link to="/register">
              <button className="secondary">Register</button>
            </Link>
          </>
        )}

        {isAuthed && (
          <>
            <div className="badge">
              Logged in as <strong>{user.username}</strong> ({user.role})
            </div>
            <button onClick={goToDashboard}>
              Go to Dashboard
            </button>
          </>
        )}
      </div>

      <hr />

      <div className="small">
        <strong>Tech stack:</strong> Flask · React · JWT · SQLite · Role-based access
      </div>
    </AppShell>
  );
}
