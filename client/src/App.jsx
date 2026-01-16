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

// Protected Route - only logged in users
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

// Public Route - redirect if already logged in
function PublicRoute({ children }) {
  const { token } = useAuth();
  
  if (token) {
    return <Navigate to="/dashboard" />;
  }
  
  return children;
}

// Dashboard Router - shows correct dashboard based on role
function DashboardRouter() {
  const { user } = useAuth();
  
  if (user?.role === 'Admin') return <AdminDashboard />;
  if (user?.role === 'Teacher') return <TeacherDashboard />;
  if (user?.role === 'Student') return <StudentDashboard />;
  
  return <div>Loading...</div>;
}

export default App;
