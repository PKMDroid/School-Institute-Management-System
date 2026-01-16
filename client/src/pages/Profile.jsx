import React from "react";
import AppShell from "../components/common/AppShell";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  return (
    <AppShell title="Profile">
      <table className="table">
        <tbody>
          <tr><th>Username</th><td>{user?.username}</td></tr>
          <tr><th>Email</th><td>{user?.email || "—"}</td></tr>
          <tr><th>Role</th><td>{user?.role}</td></tr>
        </tbody>
      </table>
    </AppShell>
  );
}
