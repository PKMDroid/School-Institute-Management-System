import React from "react";
import { Link } from "react-router-dom";
import AppShell from "../components/common/AppShell";

export default function Landing() {
  return (
    <AppShell title="School Institute Management System">
      <p className="small">
        JWT auth + role routing + basic school entities (Students, Teachers, Classes, Grades, Transcripts).
      </p>

      <div style={{ display: "flex", gap: 12, marginTop: 12, flexWrap: "wrap" }}>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/redirect">Go to dashboard</Link>
      </div>
    </AppShell>
  );
}
