import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminDashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Welcome, {user?.name}</p>
      
      <nav>
        <Link to="/admin/users">Manage Users</Link>
        <Link to="/admin/teachers">Manage Teachers</Link>
        <Link to="/admin/students">Manage Students</Link>
        <Link to="/admin/courses">Manage Courses</Link>
      </nav>

      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default AdminDashboard;
