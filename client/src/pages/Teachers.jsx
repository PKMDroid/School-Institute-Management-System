import React, { useEffect, useState } from "react";
import AppShell from "../components/common/AppShell";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../api/http";

export default function Teachers() {
  const { token, user } = useAuth();
  const [items, setItems] = useState([]);
  const [err, setErr] = useState(null);

  const [form, setForm] = useState({
    staff_no: "",
    first_name: "",
    last_name: "",
    department: ""
  });

  async function load() {
    setErr(null);
    try {
      const data = await apiFetch("/api/teachers", { token });
      setItems(data);
    } catch (e) {
      setErr(e.message);
    }
  }

  useEffect(() => { load(); }, []); // eslint-disable-line

  async function createTeacher(e) {
    e.preventDefault();
    setErr(null);
    try {
      await apiFetch("/api/teachers", { token, method: "POST", body: form });
      setForm({ staff_no: "", first_name: "", last_name: "", department: "" });
      await load();
    } catch (e2) {
      setErr(e2.message);
    }
  }

  return (
    <AppShell title="Teachers">
      {err && <div className="error">{err}</div>}

      {user?.role === "admin" && (
        <>
          <h3>Add teacher</h3>
          <form onSubmit={createTeacher}>
            <div className="row">
              <input placeholder="Staff No" value={form.staff_no}
                onChange={(e) => setForm((f) => ({ ...f, staff_no: e.target.value }))} />
              <input placeholder="Department" value={form.department}
                onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))} />
            </div>

            <div className="row">
              <input placeholder="First name" value={form.first_name}
                onChange={(e) => setForm((f) => ({ ...f, first_name: e.target.value }))} />
              <input placeholder="Last name" value={form.last_name}
                onChange={(e) => setForm((f) => ({ ...f, last_name: e.target.value }))} />
            </div>

            <button type="submit">Create</button>
          </form>
          <hr />
        </>
      )}

      <h3>All teachers</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Staff No</th>
            <th>Name</th>
            <th>Department</th>
          </tr>
        </thead>
        <tbody>
          {items.map((t) => (
            <tr key={t.id}>
              <td>{t.staff_no}</td>
              <td>{t.first_name} {t.last_name}</td>
              <td>{t.department || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppShell>
  );
}
