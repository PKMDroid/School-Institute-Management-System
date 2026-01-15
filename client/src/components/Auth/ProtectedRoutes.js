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