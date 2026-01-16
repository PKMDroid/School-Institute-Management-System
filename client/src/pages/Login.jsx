import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AppShell from "../components/common/AppShell";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    setErr(null);
    try {
      await login(username, password);
      nav("/redirect", { replace: true });
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <div className="page">
      <div className="card narrow">
        <h2>Login</h2>

        {err && <div className="error">{err}</div>}

        <form onSubmit={onSubmit}>
          <input placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)} />
          <input placeholder="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit">Login</button>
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
