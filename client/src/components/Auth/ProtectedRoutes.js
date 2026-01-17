<<<<<<< HEAD
function ProtectedRoute({ children, requiredRole }) {
  const { user, token } = useAuth();

  if (!token || !user) {
    return <LoginPage />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <UnauthorizedPage userRole={user.role} />;
  }

  return children;
}
=======
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoutes = ({ children, isAuthenticated }) => {
  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default ProtectedRoutes;
>>>>>>> Prince
