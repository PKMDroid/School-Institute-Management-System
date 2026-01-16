import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext"; // adjust if needed

export default function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, user } = useContext(AuthContext);
  const location = useLocation();

  // Not logged in -> send to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Logged in but role not allowed -> send to role router
  if (roles?.length) {
    const role = user?.role;
    if (!role || !roles.includes(role)) {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return children;
}
