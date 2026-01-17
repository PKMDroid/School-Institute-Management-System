import { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import CourseCard from '../../Shared/CourseCard';
import LoadingSpinner from '../../Shared/LoadingSpinner';

export default function StudentDashboard() {
  const { token } = useAuth();
  const [activeTab, setActiveTab] = useState('browse');
  const [availableCourses, setAvailableCourses] = useState([]);
  const [myEnrollments, setMyEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch all courses
      const coursesRes = await fetch('http://localhost:5000/api/courses', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (coursesRes.ok) {
        const data = await coursesRes.json();
        setAvailableCourses(data);
      }

      // Fetch my enrollments
      const enrollRes = await fetch('http://localhost:5000/api/enrollments', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (enrollRes.ok) {
        const data = await enrollRes.json();
        setMyEnrollments(data);
      }
    } catch (error) {
      console.error('Error:', error);
    }
    setLoading(false);
  };

  const handleEnroll = async (courseId) => {
    try {
      const response = await fetch('http://localhost:5000/api/enrollments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ course_id: courseId })
      });

      if (response.ok) {
        alert('Successfully enrolled! Awaiting approval.');
        fetchData();
      } else {
        const data = await response.json();
        alert(data.error || 'Enrollment failed');
      }
    } catch (error) {
      alert('Network error');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="fade-in">
      <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Student Dashboard</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
        Browse courses and track your progress
      </p>

      {/* Stats */}
      <div className="grid grid-2" style={{ marginBottom: '32px' }}>
        <div className="stat-card">
          <h3>{myEnrollments.length}</h3>
          <p>My Enrollments</p>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
          <h3>{availableCourses.length}</h3>
          <p>Available Courses</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ 
        display: 'flex', 
        gap: '8px', 
        marginBottom: '24px',
        borderBottom: '2px solid var(--border)'
      }}>
        <button 
          onClick={() => setActiveTab('browse')}
          style={{
            padding: '12px 24px',
            background: activeTab === 'browse' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'browse' ? 'white' : 'var(--text-secondary)',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          Browse Courses
        </button>
        <button 
          onClick={() => setActiveTab('my-courses')}
          style={{
            padding: '12px 24px',
            background: activeTab === 'my-courses' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'my-courses' ? 'white' : 'var(--text-secondary)',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          My Courses
        </button>
      </div>

      {/* Browse Tab */}
      {activeTab === 'browse' && (
        <div className="grid grid-2">
          {availableCourses.map(course => (
            <CourseCard 
              key={course.id}
              course={course}
              actions={
                <button 
                  className="btn btn-primary"
                  onClick={() => handleEnroll(course.id)}
                >
                  Enroll Now
                </button>
              }
            />
          ))}
          {availableCourses.length === 0 && (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '40px' }}>
              No courses available yet.
            </p>
          )}
        </div>
      )}

      {/* My Courses Tab */}
      {activeTab === 'my-courses' && (
        <div>
          {myEnrollments.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
                You haven't enrolled in any courses yet.
              </p>
              <button 
                className="btn btn-primary"
                onClick={() => setActiveTab('browse')}
              >
                Browse Courses
              </button>
            </div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Status</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {myEnrollments.map(enrollment => (
                  <tr key={enrollment.id}>
                    <td>Course {enrollment.course_id}</td>
                    <td>
                      <span className={`badge badge-${enrollment.status === 'approved' ? 'success' : 'warning'}`}>
                        {enrollment.status}
                      </span>
                    </td>
                    <td>
                      {enrollment.grade ? (
                        <strong>{enrollment.grade}%</strong>
                      ) : (
                        <span style={{ color: 'var(--text-tertiary)' }}>Not graded yet</span>
                      )}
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