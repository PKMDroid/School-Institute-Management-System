<<<<<<< HEAD
import { useState, useEffect } from "react";
import "./App.css";
import { AuthProvider, useAuth } from "./context/AuthContext";
=======
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Navbar from './components/Shared/Navbar';
import AdminDashboard from './components/Dashboard/Admin/AdminDashboard';
import TeacherDashboard from './components/Dashboard/Teacher/TeacherDashboard';
import StudentDashboard from './components/Dashboard/Student/StudentDashboard';
import './App.css';
>>>>>>> Prince

// ==================== ADMIN COMPONENTS ====================
import EnrollmentRequests from "./components/Admin/EnrollmentRequests";
import AdminDashboard from "./components/Admin/AdminDashboard";

// ==================== TEACHER COMPONENTS ====================
import TeacherDashboard from "./components/Teacher/TeacherDashboard";

// ==================== STUDENT COMPONENTS ====================
import StudentDashboard from "./components/Student/StudentDashboard";

// ==================== LOGIN FORM ====================
function LoginForm({ onSubmit, loading, error }) {
  const [email, setEmail] = useState("admin@test.com");
  const [password, setPassword] = useState("password123");
  const [role, setRole] = useState("admin");
  const [formError, setFormError] = useState("");

  const validateForm = () => {
    if (!email) {
      setFormError("Email is required");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFormError("Please enter a valid email");
      return false;
    }
    if (!password) {
      setFormError("Password is required");
      return false;
    }
    if (password.length < 6) {
      setFormError("Password must be at least 6 characters");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!validateForm()) {
      return;
    }

    await onSubmit(email, password);
  };

  return (
    <div className="page-container">
      <div className="landing-content">
        <h1 className="landing-title">📚 Institute Management</h1>
        <p className="landing-subtitle">Manage courses, grades, and enrollments</p>
      </div>

      <div className="form-box">
        <h2>Login</h2>

        {(formError || error) && (
          <div className="error-alert">
            ❌ {formError || error}
          </div>
        )}

        <div className="form-group">
          <label className="label">Select Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="input"
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="admin">Admin</option>
          </select>
          <small className="hint">Select your role to see demo credentials</small>
        </div>

        <div className="role-hint">
          {role === "student" && <p>Demo: student@test.com / password123</p>}
          {role === "teacher" && <p>Demo: teacher@test.com / password123</p>}
          {role === "admin" && <p>Demo: admin@test.com / password123</p>}
        </div>

        <div className="form-group">
          <label className="label">Email</label>
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setFormError("");
            }}
            className="input"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label className="label">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setFormError("");
            }}
            className="input"
            disabled={loading}
          />
          <small className="hint">Min 6 characters</small>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="submit-btn"
          style={{ opacity: loading ? 0.6 : 1 }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </div>
    </div>
  );
}

// ==================== NAVBAR ====================
function Navbar({ user, onLogout }) {
  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="nav-left">
        <h1 className="nav-title">📚 Institute Management</h1>
      </div>
      <div className="nav-right">
        <span className="user-info">
          {user.name} <span className="role-badge">{user.role}</span>
        </span>
        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
}

// ==================== LOADING SPINNER ====================
function LoadingSpinner({ message = "Loading..." }) {
  return (
    <div className="spinner-container">
      <div className="spinner"></div>
      <p>{message}</p>
    </div>
  );
}

// ==================== MAIN APP ====================
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardRouter /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

<<<<<<< HEAD
function DemoApp() {
  const { user, token, login, logout, loading, error } = useAuth();
  const [currentRoute, setCurrentRoute] = useState("/");

  // Auto-redirect based on user role after login
  useEffect(() => {
    if (token && user) {
      setCurrentRoute(`/${user.role}`);
    } else {
      setCurrentRoute("/");
    }
  }, [token, user]);

  const handleLogout = () => {
    logout();
    setCurrentRoute("/");
  };

  // Not logged in - show login page
  if (!token || !user) {
    return <LoginForm onSubmit={login} loading={loading} error={error} />;
  }

  // Render appropriate dashboard based on role
  const renderDashboard = () => {
    switch (user.role) {
      case "admin":
        return <AdminDashboard />;
      case "teacher":
        return <TeacherDashboard />;
      case "student":
        return <StudentDashboard />;
      default:
        return <div className="container"><p>Role not recognized</p></div>;
    }
  };

  return (
    <div className="app-container">
      <Navbar user={user} onLogout={handleLogout} />
      <div className="container">
        {renderDashboard()}
      </div>
    </div>
  );
}

export default App;
=======
function ProtectedRoute({ children }) {
  const { token } = useAuth();
  
  if (!token) {
    return <Navigate to="/login" />;
  }
  
  return (
    <>
      <Navbar />
      <div className="container" style={{ marginTop: '24px' }}>
        {children}
      </div>
    </>
  );
}

function PublicRoute({ children }) {
  const { token } = useAuth();
  
  if (token) {
    return <Navigate to="/dashboard" />;
  }
  
  return children;
}

function DashboardRouter() {
  const { user } = useAuth();
  
  if (user?.role === 'Admin') return <AdminDashboard />;
  if (user?.role === 'Teacher') return <TeacherDashboard />;
  if (user?.role === 'Student') return <StudentDashboard />;
  
  return <div>Loading...</div>;
}

export default App;
>>>>>>> Prince
