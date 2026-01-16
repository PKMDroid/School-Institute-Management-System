import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function RoleRedirect() {
  const { user, loading, isAuthed } = useAuth();

  if (loading) return <div style={{ padding: 20 }}>Loading...</div>;
  if (!isAuthed) return <Navigate to="/" replace />;

  if (user.role === "admin") return <Navigate to="/admin" replace />;
  if (user.role === "teacher") return <Navigate to="/teacher" replace />;
  return <Navigate to="/student" replace />;
}
