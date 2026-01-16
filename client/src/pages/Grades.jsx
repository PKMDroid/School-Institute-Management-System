import React, { useEffect, useState } from "react";
import AppShell from "../components/common/AppShell";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../api/http";

export default function Grades() {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [err, setErr] = useState(null);

  const [form, setForm] = useState({
    student_id: "",
    course_id: "",
    year: "2026",
    term: "Term 1",
    score: "",
    grade: ""
  });

  async function loadAll() {
    setErr(null);
    try {
      const [enr, sts, crs] = await Promise.all([
        apiFetch("/api/enrollments", { token }),
        apiFetch("/api/students", { token }),
        apiFetch("/api/courses", { token }),
      ]);
      setItems(enr);
      setStudents(sts);
      setCourses(crs);
    } catch (e) {
      setErr(e.message);
    }
  }

  useEffect(() => { loadAll(); }, []); // eslint-disable-line

  async function createEnrollment(e) {
    e.preventDefault();
    setErr(null);
    try {
      const payload = {
        ...form,
        student_id: form.student_id ? Number(form.student_id) : null,
        course_id: form.course_id ? Number(form.course_id) : null,
        score: form.score === "" ? null : Number(form.score),
      };
      await apiFetch("/api/enrollments", { token, method: "POST", body: payload });
      setForm((f) => ({ ...f, score: "", grade: "" }));
      await loadAll();
    } catch (e2) {
      setErr(e2.message);
    }
  }

  return (
    <AppShell title="Grades">
      {err && <div className="error">{err}</div>}

      <h3>Record grade</h3>
      <form onSubmit={createEnrollment}>
        <div className="row">
          <select value={form.student_id} onChange={(e) => setForm((f) => ({ ...f, student_id: e.target.value }))}>
            <option value="">Select student</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.admission_no} — {s.first_name} {s.last_name}
              </option>
            ))}
          </select>

          <select value={form.course_id} onChange={(e) => setForm((f) => ({ ...f, course_id: e.target.value }))}>
            <option value="">Select class</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.code} — {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="row">
          <input placeholder="Year (e.g., 2026)" value={form.year} onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))} />
          <input placeholder="Term (e.g., Term 1)" value={form.term} onChange={(e) => setForm((f) => ({ ...f, term: e.target.value }))} />
        </div>

        <div className="row">
          <input placeholder="Score (e.g., 78)" value={form.score} onChange={(e) => setForm((f) => ({ ...f, score: e.target.value }))} />
          <input placeholder="Grade (e.g., B+)" value={form.grade} onChange={(e) => setForm((f) => ({ ...f, grade: e.target.value }))} />
        </div>

        <button type="submit">Save</button>
      </form>

      <hr />
      <h3>All recorded grades</h3>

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
          {items.map((e) => (
            <tr key={e.id}>
              <td>{e.student ? `${e.student.admission_no} — ${e.student.first_name} ${e.student.last_name}` : e.student_id}</td>
              <td>{e.course ? `${e.course.code} — ${e.course.name}` : e.course_id}</td>
              <td>{(e.year || "—")}/{(e.term || "—")}</td>
              <td>{e.score ?? "—"}</td>
              <td>{e.grade || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppShell>
  );
}
