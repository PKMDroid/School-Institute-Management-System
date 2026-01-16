import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Auth/Login';
import Navbar from './components/Shared/Navbar';
import AdminDashboard from './components/Dashboard/Admin/AdminDashboard';
import TeacherDashboard from './components/Dashboard/Teacher/TeacherDashboard';
import StudentDashboard from './components/Dashboard/Student/StudentDashboard';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

function AppContent() {
  const { user, token } = useAuth();

  if (!token) {
    return <Login />;
  }

  return (
    <div>
      <Navbar />
      <div className="container" style={{ marginTop: '24px' }}>
        {user?.role === 'Admin' && <AdminDashboard />}
        {user?.role === 'Teacher' && <TeacherDashboard />}
        {user?.role === 'Student' && <StudentDashboard />}
      </div>
    </div>
  );
}

export default App;
