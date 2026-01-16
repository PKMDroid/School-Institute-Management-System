import React from "react";
import AppShell from "../components/common/AppShell";

export default function StudentDashboard() {
  return (
    <AppShell title="Student Dashboard">
      <p className="small">
        Student role is currently read-only in this starter. You can extend it to show “my transcript”.
      </p>
    </AppShell>
  );
}
