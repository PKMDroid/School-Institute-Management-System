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

export default function TeacherDashboard() {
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
    <AppShell title="Teacher Dashboard">
      {err && <div className="error">{err}</div>}
      {!data && !err && <div className="small">Loading...</div>}

      {data && (
        <>
          {data.teacher && (
            <div className="badge" style={{ marginBottom: 10 }}>
              {data.teacher.staff_no} — {data.teacher.first_name} {data.teacher.last_name}
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
            <Stat label="My Classes" value={data.counts.my_courses} />
            <Stat label="My Grades Recorded" value={data.counts.my_grades_recorded} />
          </div>

          <hr />

          <div className="navlinks">
            <Link to="/classes">My Classes</Link>
            <Link to="/grades">Record Grades</Link>
            <Link to="/students">Students</Link>
            <Link to="/transcripts">Transcripts</Link>
          </div>

          <hr />

          <h3>My Recent Classes</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
              </tr>
            </thead>
            <tbody>
              {data.recent.courses?.length ? data.recent.courses.map((c) => (
                <tr key={c.id}>
                  <td>{c.code}</td>
                  <td>{c.name}</td>
                </tr>
              )) : (
                <tr><td colSpan="2" className="small">No classes assigned.</td></tr>
              )}
            </tbody>
          </table>

          <hr />

          <h3>Recent Grades (My Classes)</h3>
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
