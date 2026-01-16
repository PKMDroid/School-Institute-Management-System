import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setErr(null);

    const u = username.trim();
    const p = password;

    if (!u || !p) {
      setErr("Please enter username and password.");
      return;
    }

    setSubmitting(true);
    try {
      await login(u, p);
      nav("/redirect", { replace: true });
    } catch (e) {
      setErr(e?.message || "Login failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page">
      <div className="card narrow">
        <h2>Login</h2>

        {err && <div className="error">{err}</div>}

        <form onSubmit={onSubmit}>
          <input
            placeholder="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
          />
          <input
            placeholder="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
          <button type="submit" disabled={submitting}>
            {submitting ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="small" style={{ marginTop: 12 }}>
          No account? <Link to="/register">Register</Link>
        </p>

        <hr />
        <p className="small">Seeded users:</p>
        <ul className="small">
          <li>admin / admin1234</li>
          <li>teacher / teacher1234</li>
          <li>student / student1234</li>
        </ul>
      </div>
    </div>
  );
}
