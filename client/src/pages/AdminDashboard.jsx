import React, { useEffect, useState } from "react";
import AppShell from "../components/common/AppShell";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../api/http";
import { Link } from "react-router-dom";

function Stat({ label, value }) {
  return (
    <div style={{ border: "1px solid #1e293b", borderRadius: 12, padding: 14 }}>
      <div className="small">{label}</div>
      <div style={{ fontSize: "1.4rem", fontWeight: 700, marginTop: 6 }}>{value}</div>
    </div>
  );
}

export default function AdminDashboard() {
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
    <AppShell title="Admin Dashboard">
      {err && <div className="error">{err}</div>}
      {!data && !err && <div className="small">Loading dashboard...</div>}

      {data && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 12 }}>
            <Stat label="Students" value={data.counts.students ?? 0} />
            <Stat label="Teachers" value={data.counts.teachers ?? 0} />
            <Stat label="Classes" value={data.counts.courses ?? 0} />
            <Stat label="Grades Recorded" value={data.counts.grades ?? 0} />
          </div>

          <hr />

          <div className="navlinks" style={{ marginBottom: 10 }}>
            <Link to="/students">Manage Students</Link>
            <Link to="/teachers">Manage Teachers</Link>
            <Link to="/classes">Manage Classes</Link>
            <Link to="/grades">Record Grades</Link>
            <Link to="/transcripts">View Transcripts</Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <h3>Recent Students</h3>
              <table className="table">
                <thead>
                  <tr>
                    <th>Admission</th>
                    <th>Name</th>
                    <th>Year/Stream</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recent.students?.length ? data.recent.students.map((s) => (
                    <tr key={s.id}>
                      <td>{s.admission_no}</td>
                      <td>{s.first_name} {s.last_name}</td>
                      <td>{(s.year || "—")}/{(s.stream || "—")}</td>
                    </tr>
                  )) : (
                    <tr><td colSpan="3" className="small">No students yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>

            <div>
              <h3>Recent Classes</h3>
              <table className="table">
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Name</th>
                    <th>Teacher</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recent.courses?.length ? data.recent.courses.map((c) => (
                    <tr key={c.id}>
                      <td>{c.code}</td>
                      <td>{c.name}</td>
                      <td>{c.teacher ? `${c.teacher.first_name} ${c.teacher.last_name}` : "—"}</td>
                    </tr>
                  )) : (
                    <tr><td colSpan="3" className="small">No classes yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <hr />

          <h3>Recent Grades</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Class</th>
                <th>Year/Term</th>
                <th>Score</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {data.recent.grades?.length ? data.recent.grades.map((g) => (
                <tr key={g.id}>
                  <td>{g.student ? `${g.student.admission_no} — ${g.student.first_name} ${g.student.last_name}` : g.student_id}</td>
                  <td>{g.course ? `${g.course.code} — ${g.course.name}` : g.course_id}</td>
                  <td>{(g.year || "—")}/{(g.term || "—")}</td>
                  <td>{g.score ?? "—"}</td>
                  <td>{g.grade || "—"}</td>
                </tr>
              )) : (
                <tr><td colSpan="5" className="small">No grades recorded yet.</td></tr>
              )}
            </tbody>
          </table>
        </>
      )}
    </AppShell>
  );
}
