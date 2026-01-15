import { useState } from "react";
import "./App.css";
import { AuthProvider, useAuth } from "./context/AuthContext";
import EnrollmentRequests from "./components/Admin/EnrollmentRequests";
import { EnrollmentRequests } from "./components/Admin/EnrollmentRequests";

function App() {
  return (
    <AuthProvider>
      <DemoApp />
    </AuthProvider>
  );
}

function DemoApp() {
  const { user, token, login, logout } = useAuth();
  const [currentView, setCurrentView] = useState("login");
  const [email, setEmail] = useState("admin@test.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    const success = await login(email, password);
    if (success) {
      setCurrentView("enrollments");
    } else {
      setError("Login failed. Check credentials.");
    }
  };

  if (!token) {
    return (
      <div className="container">
        <h1>Institute Management System</h1>

        <div className="form">
          <h2>Admin Login</h2>

          {error && <div className="error">{error}</div>}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
          />

          <button className="primary-btn" onClick={handleLogin}>
            Login
          </button>

          <p className="demo-hint">
            Demo: admin@test.com / password123
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="navbar">
        <h1>Institute Management</h1>

        <div className="navbar-right">
          <p>
            Welcome, {user?.name} ({user?.role})
          </p>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      {user?.role === "admin" && (
        <div className="nav-buttons">
          <button
            className="nav-btn"
            onClick={() => setCurrentView("enrollments")}
          >
            Enrollment Requests
          </button>
        </div>
      )}

      {currentView === "enrollments" && <EnrollmentRequests />}
    </div>
  );
}

export default App;
