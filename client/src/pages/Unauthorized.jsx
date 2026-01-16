import React from "react";
import AppShell from "../components/common/AppShell";

export default function Unauthorized() {
  return (
    <AppShell title="Unauthorized">
      <p>You do not have access to that page.</p>
    </AppShell>
  );
}
