import React, { useEffect, useState } from "react";
import AppShell from "../components/common/AppShell";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../api/http";

export default function Transcripts() {
  const { token, user } = useAuth();
  const [students, setStudents] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [result, setResult] = useState(null);
  const [err, setErr] = useState(null);

  async function loadStudentsIfNeeded() {
    setErr(null);
    try {
      if (user.role === "student") {
        // student transcript uses linked student_id from /me
        if (user.student_id) setStudentId(String(user.student_id));
        return;
      }
      const data = await apiFetch("/api/students", { token });
      setStudents(data);
    } catch (e) {
      setErr(e.message);
    }
  }

  async function loadTranscript(id) {
    if (!id) return;
    setErr(null);
    try {
      const data = await apiFetch(`/api/students/${id}/transcript`, { token });
      setResult(data);
    } catch (e) {
      setErr(e.message);
    }
  }

  useEffect(() => { loadStudentsIfNeeded(); }, []); // eslint-disable-line
  useEffect(() => { loadTranscript(studentId); }, [studentId]); // eslint-disable-line

  return (
    <AppShell title="Transcripts">
      {err && <div className="error">{err}</div>}

      {user.role !== "student" && (
        <div className="row">
          <select value={studentId} onChange={(e) => setStudentId(e.target.value)}>
            <option value="">Select student</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.admission_no} — {s.first_name} {s.last_name}
              </option>
            ))}
          </select>
          <div className="small">Select a student to view transcript (grouped by year/term).</div>
        </div>
      )}

      {user.role === "student" && (
        <div className="small">
          Showing your transcript.
        </div>
      )}

      {result && (
        <>
          <hr />
          <h3>
            Transcript: {result.student.admission_no} — {result.student.first_name} {result.student.last_name}
          </h3>

          {result.transcript.length === 0 ? (
            <p className="small">No records yet.</p>
          ) : (
            result.transcript.map((block) => (
              <div key={`${block.year}-${block.term}`} style={{ marginBottom: 16 }}>
                <div className="badge" style={{ marginBottom: 10 }}>
                  {block.year} • {block.term}
                </div>

                <table className="table">
                  <thead>
                    <tr>
                      <th>Class</th>
                      <th>Score</th>
                      <th>Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {block.records.map((r) => (
                      <tr key={r.id}>
                        <td>{r.course ? `${r.course.code} — ${r.course.name}` : r.course_id}</td>
                        <td>{r.score ?? "—"}</td>
                        <td>{r.grade || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))
          )}
        </>
      )}
    </AppShell>
  );
}
