import React, { useState } from "react";
import AppShell from "../components/common/AppShell";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../api/http";

export default function Settings() {
  const { user, token, logout } = useAuth();

  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState(null);
  const [saving, setSaving] = useState(false);

  async function changePassword(e) {
    e.preventDefault();
    setErr(null);
    setMsg(null);

    if (!current || !next) {
      setErr("Please fill in all fields.");
      return;
    }

    setSaving(true);
    try {
      await apiFetch("/api/auth/change-password", {
        method: "POST",
        token,
        body: {
          current_password: current,
          new_password: next,
        },
      });

      setMsg("Password updated successfully.");
      setCurrent("");
      setNext("");
    } catch (e) {
      setErr(e.message || "Failed to update password.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell title="Settings">
      <div style={{ maxWidth: 420 }}>
        <div className="badge" style={{ marginBottom: 12 }}>
          {user.username} — {user.role}
        </div>

        <h3>Change Password</h3>

        {err && <div className="error">{err}</div>}
        {msg && (
          <div
            style={{
              background: "rgba(34,197,94,0.15)",
              border: "1px solid rgba(34,197,94,0.4)",
              color: "#bbf7d0",
              padding: 10,
              borderRadius: 8,
              marginBottom: 10,
              fontSize: "0.9rem",
            }}
          >
            {msg}
          </div>
        )}

        <form onSubmit={changePassword}>
          <input
            type="password"
            placeholder="Current password"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            autoComplete="current-password"
          />
          <input
            type="password"
            placeholder="New password"
            value={next}
            onChange={(e) => setNext(e.target.value)}
            autoComplete="new-password"
          />
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Update Password"}
          </button>
        </form>

        <hr />

        <button className="secondary" onClick={logout}>
          Logout
        </button>
      </div>
    </AppShell>
  );
}
