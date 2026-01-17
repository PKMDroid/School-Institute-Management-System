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
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [newCourse, setNewCourse] = useState({
    title: '',
    description: '',
    department_id: 1
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const coursesRes = await fetch('http://localhost:5000/api/courses', {
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (coursesRes.ok) {
        const coursesData = await coursesRes.json();
        console.log('Courses:', coursesData);
        setCourses(coursesData);
      } else {
        console.error('Courses fetch failed:', coursesRes.status);
      }

      const enrollRes = await fetch('http://localhost:5000/api/enrollments', {
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (enrollRes.ok) {
        const enrollData = await enrollRes.json();
        console.log('Enrollments:', enrollData);
        setEnrollments(enrollData);
      } else {
        console.error('Enrollments fetch failed:', enrollRes.status);
      }

      setPendingApprovals([]);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    setLoading(false);
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/courses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newCourse)
      });
      
      if (response.ok) {
        alert('Course created successfully!');
        setShowCourseForm(false);
        setNewCourse({ title: '', description: '', department_id: 1 });
        fetchData();
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to create course');
      }
    } catch (error) {
      alert('Network error');
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/courses/${courseId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        alert('Course deleted successfully!');
        fetchData();
      } else {
        alert('Failed to delete course');
      }
    } catch (error) {
      alert('Network error');
    }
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
          <h3>{enrollments.filter(e => e.status === 'approved').length}</h3>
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
            cursor: 'pointer',
            fontWeight: '600'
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
          onClick={() => setActiveTab('enrollments')}
          style={{
            padding: '12px 24px',
            background: activeTab === 'enrollments' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'enrollments' ? 'white' : 'var(--text-secondary)',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          Enrollments
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-2">
          <div className="card">
            <h3 style={{ marginBottom: '16px' }}>Recent Activity</h3>
            <div style={{ color: 'var(--text-secondary)' }}>
              <p style={{ marginBottom: '12px' }}>📚 {courses.length} courses available</p>
              <p style={{ marginBottom: '12px' }}>✅ {enrollments.filter(e => e.status === 'approved').length} enrollments approved</p>
              <p style={{ marginBottom: '12px' }}>⏳ {enrollments.filter(e => e.status === 'pending').length} enrollments pending</p>
            </div>
          </div>
          <div className="card">
            <h3 style={{ marginBottom: '16px' }}>Quick Actions</h3>
            <button className="btn btn-primary" style={{ width: '100%', marginBottom: '12px' }} onClick={() => setActiveTab('courses')}>
              Manage Courses
            </button>
            <button className="btn btn-secondary" style={{ width: '100%' }} onClick={() => setActiveTab('enrollments')}>
              View All Enrollments
            </button>
          </div>
        </div>
      )}

      {/* Courses Tab */}
      {activeTab === 'courses' && (
        <div>
          <button 
            className="btn btn-primary" 
            style={{ marginBottom: '24px' }}
            onClick={() => setShowCourseForm(!showCourseForm)}
          >
            {showCourseForm ? 'Cancel' : '+ Add New Course'}
          </button>

          {showCourseForm && (
            <div className="card" style={{ marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '16px' }}>Create New Course</h3>
              <form onSubmit={handleCreateCourse}>
                <div className="form-group">
                  <label>Course Title</label>
                  <input
                    type="text"
                    className="input"
                    value={newCourse.title}
                    onChange={(e) => setNewCourse({...newCourse, title: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    className="input"
                    rows="4"
                    value={newCourse.description}
                    onChange={(e) => setNewCourse({...newCourse, description: e.target.value})}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Create Course
                </button>
              </form>
            </div>
          )}

          <div className="grid grid-2">
            {courses.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>
                No courses available. Create your first course!
              </p>
            ) : (
              courses.map(course => (
                <CourseCard 
                  key={course.id} 
                  course={course}
                  actions={
                    <button className="btn btn-danger" onClick={() => handleDeleteCourse(course.id)}>
                      Delete
                    </button>
                  }
                />
              ))
            )}
          </div>
        </div>
      )}

      {/* Enrollments Tab */}
      {activeTab === 'enrollments' && (
        <div className="card">
          <h3 style={{ marginBottom: '24px' }}>All Enrollments</h3>
          {enrollments.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '40px' }}>
              No enrollments yet.
            </p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Course ID</th>
                  <th>Status</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {enrollments.map(enrollment => (
                  <tr key={enrollment.id}>
                    <td>{enrollment.user_id}</td>
                    <td>{enrollment.course_id}</td>
                    <td>
                      <span className={`badge badge-${enrollment.status === 'approved' ? 'success' : 'warning'}`}>
                        {enrollment.status}
                      </span>
                    </td>
                    <td>
                      {enrollment.grade ? `${enrollment.grade}%` : 'Not graded'}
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
