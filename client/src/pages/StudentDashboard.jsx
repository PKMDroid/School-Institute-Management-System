import React, { useEffect, useState } from "react";
import AppShell from "../components/common/AppShell";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../api/http";
import { Link } from "react-router-dom";

function Stat({ label, value }) {
  return (
    <div style={{ border: "1px solid #1e293b", borderRadius: 12, padding: 14 }}>
      <div className="small">{label}</div>
      <div style={{ fontSize: "1.4rem", fontWeight: 700, marginTop: 6 }}>
        {value ?? "—"}
      </div>
    </div>
  );
}

export default function StudentDashboard() {
  const { token } = useAuth();
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setErr(null);
      try {
        const res = await apiFetch("/api/dashboard/summary", { token });
        if (mounted) setData(res);
      } catch (e) {
        if (mounted) setErr(e.message);
      }
    }
    load();
    return () => { mounted = false; };
  }, [token]);

  return (
    <AppShell title="Student Dashboard">
      {err && <div className="error">{err}</div>}
      {!data && !err && <div className="small">Loading...</div>}

      {data && (
        <>
          <div style={{ marginBottom: 10 }}>
            <div className="badge">
              {data.student.admission_no} — {data.student.first_name} {data.student.last_name}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
            <Stat label="Grades Recorded" value={data.counts.grades_recorded} />
            <Stat label="Average Score" value={data.counts.average_score} />
          </div>

          <hr />

          <div className="navlinks">
            <Link to="/profile">Profile</Link>
            <Link to="/transcripts">Transcript</Link>
            <Link to="/settings">Settings</Link>
          </div>

          <hr />

          <h3>Recent Grades</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Class</th>
                <th>Year/Term</th>
                <th>Score</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {data.recent.grades?.length ? data.recent.grades.map((g) => (
                <tr key={g.id}>
                  <td>{g.course ? `${g.course.code} — ${g.course.name}` : g.course_id}</td>
                  <td>{(g.year || "—")}/{(g.term || "—")}</td>
                  <td>{g.score ?? "—"}</td>
                  <td>{g.grade || "—"}</td>
                </tr>
              )) : (
                <tr><td colSpan="4" className="small">No grades yet.</td></tr>
              )}
            </tbody>
          </table>
        </>
      )}
    </AppShell>
  );
}
