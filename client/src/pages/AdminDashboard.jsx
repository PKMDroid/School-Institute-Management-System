import React from "react";
import AppShell from "../components/common/AppShell";

export default function AdminDashboard() {
  return (
    <AppShell title="Admin Dashboard">
      <p className="small">
        Admin can create/update/delete Students, Teachers, Classes, and manage enrollments.
      </p>
    </AppShell>
  );
}
