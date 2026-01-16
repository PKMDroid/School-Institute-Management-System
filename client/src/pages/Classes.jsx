import React, { useEffect, useState } from "react";
import AppShell from "../components/common/AppShell";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../api/http";

export default function Classes() {
  const { token, user } = useAuth();
  const [items, setItems] = useState([]);
  const [err, setErr] = useState(null);

  const [form, setForm] = useState({ code: "", name: "" });

  async function load() {
    setErr(null);
    try {
      const data = await apiFetch("/api/courses", { token });
      setItems(data);
    } catch (e) {
      setErr(e.message);
    }
  }

  useEffect(() => { load(); }, []); // eslint-disable-line

  async function createCourse(e) {
    e.preventDefault();
    setErr(null);
    try {
      await apiFetch("/api/courses", { token, method: "POST", body: form });
      setForm({ code: "", name: "" });
      await load();
    } catch (e2) {
      setErr(e2.message);
    }
  }

  return (
    <AppShell title="Classes (Courses)">
      {err && <div className="error">{err}</div>}

      {user?.role === "admin" && (
        <>
          <h3>Add class</h3>
          <form onSubmit={createCourse}>
            <div className="row">
              <input placeholder="Code (e.g., ENG101)" value={form.code}
                onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))} />
              <input placeholder="Name (e.g., English)" value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
            </div>
            <button type="submit">Create</button>
          </form>
          <hr />
        </>
      )}

      <h3>All classes</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Teacher</th>
          </tr>
        </thead>
        <tbody>
          {items.map((c) => (
            <tr key={c.id}>
              <td>{c.code}</td>
              <td>{c.name}</td>
              <td>{c.teacher ? `${c.teacher.first_name} ${c.teacher.last_name}` : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppShell>
  );
}
