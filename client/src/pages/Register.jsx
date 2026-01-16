import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();

  const [form, setForm] = useState({ username: "", email: "", password: "", role: "student" });
  const [err, setErr] = useState(null);

  function update(key, val) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setErr(null);
    try {
      await register(form);
      nav("/redirect", { replace: true });
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <div className="page">
      <div className="card narrow">
        <h2>Register</h2>

        {err && <div className="error">{err}</div>}

        <form onSubmit={onSubmit}>
          <input placeholder="username" value={form.username} onChange={(e) => update("username", e.target.value)} />
          <input placeholder="email (optional)" value={form.email} onChange={(e) => update("email", e.target.value)} />
          <input placeholder="password" type="password" value={form.password} onChange={(e) => update("password", e.target.value)} />

          <select value={form.role} onChange={(e) => update("role", e.target.value)}>
            <option value="student">student</option>
            <option value="teacher">teacher</option>
            <option value="admin">admin</option>
          </select>

          <button type="submit">Create account</button>
        </form>

        <p className="small" style={{ marginTop: 12 }}>
          Have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
