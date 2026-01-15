import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/UserContext';
import enrollmentService from '../../services/enrollmentService';
import styles from '../../styles/components/Students/EnrollmentCoursesStyles';
// EnrollmentCourses.jsx - View for students to see their enrolled courses
export default
function EnrolledCourses() {
  const { user, token } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    setLoading(true);
    try {
      const data = await enrollmentService.getStudentEnrollments(user?.id, token);
      setEnrollments(data.data || data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading enrolled courses...</div>;
  if (error) return <div style={styles.error}>Error: {error}</div>;

  return (
    <div style={styles.gridContainer}>
      {enrollments.length === 0 ? (
        <p>You are not enrolled in any courses</p>
      ) : (
        enrollments.map(enrollment => (
          <div key={enrollment.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <h3 style={{ margin: 0 }}>{enrollment.course_name}</h3>
            </div>
            <div style={styles.cardBody}>
              <p>
                <strong>Status:</strong>{' '}
                <span style={{
                  ...styles.badge,
                  backgroundColor: enrollment.status === 'approved' ? '#27ae60' : '#f39c12'
                }}>
                  {enrollment.status}
                </span>
              </p>
              <p><strong>Grade:</strong> {enrollment.grade || 'Not graded yet'}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}