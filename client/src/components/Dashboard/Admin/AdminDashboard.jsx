import { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import CourseCard from '../../Shared/CourseCard';
import LoadingSpinner from '../../Shared/LoadingSpinner';

export default function AdminDashboard() {
  const { token } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [pendingApprovals, setPendingApprovals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch courses
      const coursesRes = await fetch('http://localhost:5000/api/courses', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (coursesRes.ok) {
        const coursesData = await coursesRes.json();
        setCourses(coursesData);
      }

      // Fetch enrollments
      const enrollRes = await fetch('http://localhost:5000/api/enrollments', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (enrollRes.ok) {
        const enrollData = await enrollRes.json();
        setEnrollments(enrollData);
      }

      // Mock pending approvals (you'll get this from backend later)
      setPendingApprovals([
        { id: 1, username: 'john_teacher', email: 'john@test.com', role: 'Teacher' },
        { id: 2, username: 'jane_admin', email: 'jane@test.com', role: 'Admin' }
      ]);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    setLoading(false);
  };

  const handleApprove = (id) => {
    setPendingApprovals(pendingApprovals.filter(p => p.id !== id));
    alert('User approved!');
  };

  const handleReject = (id) => {
    setPendingApprovals(pendingApprovals.filter(p => p.id !== id));
    alert('User rejected!');
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="fade-in">
      <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Admin Dashboard</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
        Manage your institution's courses, users, and enrollments
      </p>

      {/* Stats Cards */}
      <div className="grid grid-3" style={{ marginBottom: '32px' }}>
        <div className="stat-card">
          <h3>{courses.length}</h3>
          <p>Total Courses</p>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
          <h3>{enrollments.length}</h3>
          <p>Active Enrollments</p>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}>
          <h3>{pendingApprovals.length}</h3>
          <p>Pending Approvals</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ 
        display: 'flex', 
        gap: '8px', 
        marginBottom: '24px',
        borderBottom: '2px solid var(--border)',
        paddingBottom: '0'
      }}>
        <button 
          onClick={() => setActiveTab('overview')}
          style={{
            padding: '12px 24px',
            background: activeTab === 'overview' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'overview' ? 'white' : 'var(--text-secondary)',
            border: 'none',
            borderBottom: activeTab === 'overview' ? '2px solid var(--primary)' : 'none',
            cursor: 'pointer',
            fontWeight: '600',
            marginBottom: '-2px'
          }}
        >
          Overview
        </button>
        <button 
          onClick={() => setActiveTab('courses')}
          style={{
            padding: '12px 24px',
            background: activeTab === 'courses' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'courses' ? 'white' : 'var(--text-secondary)',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          Courses
        </button>
        <button 
          onClick={() => setActiveTab('approvals')}
          style={{
            padding: '12px 24px',
            background: activeTab === 'approvals' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'approvals' ? 'white' : 'var(--text-secondary)',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600',
            position: 'relative'
          }}
        >
          Pending Approvals
          {pendingApprovals.length > 0 && (
            <span style={{
              position: 'absolute',
              top: '6px',
              right: '6px',
              background: 'var(--error)',
              color: 'white',
              borderRadius: '50%',
              width: '20px',
              height: '20px',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {pendingApprovals.length}
            </span>
          )}
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-2">
          <div className="card">
            <h3 style={{ marginBottom: '16px' }}>Recent Activity</h3>
            <div style={{ color: 'var(--text-secondary)' }}>
              <p style={{ marginBottom: '12px' }}>📚 5 new courses added this week</p>
              <p style={{ marginBottom: '12px' }}>✅ 23 enrollments approved</p>
              <p style={{ marginBottom: '12px' }}>👥 {pendingApprovals.length} users pending approval</p>
            </div>
          </div>
          <div className="card">
            <h3 style={{ marginBottom: '16px' }}>Quick Actions</h3>
            <button className="btn btn-primary" style={{ width: '100%', marginBottom: '12px' }}>
              + Add New Course
            </button>
            <button className="btn btn-secondary" style={{ width: '100%' }}>
              View All Enrollments
            </button>
          </div>
        </div>
      )}

      {/* Courses Tab */}
      {activeTab === 'courses' && (
        <div>
          <button className="btn btn-primary" style={{ marginBottom: '24px' }}>
            + Add New Course
          </button>
          <div className="grid grid-2">
            {courses.map(course => (
              <CourseCard 
                key={course.id} 
                course={course}
                actions={
                  <>
                    <button className="btn btn-secondary">Edit</button>
                    <button className="btn btn-danger">Delete</button>
                  </>
                }
              />
            ))}
            {courses.length === 0 && (
              <p style={{ color: 'var(--text-secondary)', gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>
                No courses available. Create your first course!
              </p>
            )}
          </div>
        </div>
      )}

      {/* Approvals Tab */}
      {activeTab === 'approvals' && (
        <div className="card">
          <h3 style={{ marginBottom: '24px' }}>Pending User Approvals</h3>
          {pendingApprovals.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '40px' }}>
              No pending approvals! 🎉
            </p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingApprovals.map(user => (
                  <tr key={user.id}>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className="badge badge-warning">{user.role}</span>
                    </td>
                    <td>
                      <button 
                        className="btn btn-success" 
                        style={{ marginRight: '8px' }}
                        onClick={() => handleApprove(user.id)}
                      >
                        Approve
                      </button>
                      <button 
                        className="btn btn-danger"
                        onClick={() => handleReject(user.id)}
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}