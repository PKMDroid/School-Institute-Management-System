import React, { useEffect, useState } from "react";
import AppShell from "../components/common/AppShell";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../api/http";

export default function Students() {
  const { token, user } = useAuth();
  const [items, setItems] = useState([]);
  const [err, setErr] = useState(null);

  // admin can create
  const [form, setForm] = useState({
    admission_no: "",
    first_name: "",
    last_name: "",
    year: "",
    stream: ""
  });

  async function load() {
    setErr(null);
    try {
      const data = await apiFetch("/api/students", { token });
      setItems(data);
    } catch (e) {
      setErr(e.message);
    }
  }

  useEffect(() => { load(); }, []); // eslint-disable-line

  async function createStudent(e) {
    e.preventDefault();
    setErr(null);
    try {
      await apiFetch("/api/students", { token, method: "POST", body: form });
      setForm({ admission_no: "", first_name: "", last_name: "", year: "", stream: "" });
      await load();
    } catch (e2) {
      setErr(e2.message);
    }
  }

  return (
    <AppShell title="Students">
      {err && <div className="error">{err}</div>}

      {user?.role === "admin" && (
        <>
          <h3 style={{ marginTop: 0 }}>Add student</h3>
          <form onSubmit={createStudent}>
            <div className="row">
              <input placeholder="Admission No" value={form.admission_no}
                onChange={(e) => setForm((f) => ({ ...f, admission_no: e.target.value }))} />
              <input placeholder="Year (e.g., Form 2)" value={form.year}
                onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))} />
            </div>

            <div className="row">
              <input placeholder="First name" value={form.first_name}
                onChange={(e) => setForm((f) => ({ ...f, first_name: e.target.value }))} />
              <input placeholder="Last name" value={form.last_name}
                onChange={(e) => setForm((f) => ({ ...f, last_name: e.target.value }))} />
            </div>

            <input placeholder="Stream (e.g., East)" value={form.stream}
              onChange={(e) => setForm((f) => ({ ...f, stream: e.target.value }))} />

            <button type="submit">Create</button>
          </form>

          <hr />
        </>
      )}

      <h3>All students</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Admission</th>
            <th>Name</th>
            <th>Year</th>
            <th>Stream</th>
          </tr>
        </thead>
        <tbody>
          {items.map((s) => (
            <tr key={s.id}>
              <td>{s.admission_no}</td>
              <td>{s.first_name} {s.last_name}</td>
              <td>{s.year || "—"}</td>
              <td>{s.stream || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppShell>
  );
}
