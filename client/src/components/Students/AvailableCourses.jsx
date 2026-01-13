import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/UserContext';
import enrollmentService from '../../services/enrollmentService';
import styles from '../../styles/components/Students/AvailableCoursesStyles';   
// AvailableCourses.js - List of courses available for enrollment
function AvailableCourses({ onEnroll }) {
  const { token } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const data = await enrollmentService.getAll(token);
      setCourses(data.data || data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading available courses...</div>;
  if (error) return <div style={styles.error}>Error: {error}</div>;

  return (
    <div style={styles.gridContainer}>
      {courses.length === 0 ? (
        <p>No courses available</p>
      ) : (
        courses.map(course => (
          <div key={course.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <h3 style={{ margin: 0 }}>{course.code}</h3>
            </div>
            <div style={styles.cardBody}>
              <p style={{ marginBottom: '10px' }}><strong>{course.name}</strong></p>
              <p style={{ color: '#666', fontSize: '14px' }}>{course.description}</p>
              <p><strong>Available Seats:</strong> {course.capacity - course.enrollments_count}/{course.capacity}</p>
            </div>
            <div style={styles.cardFooter}>
              <button
                onClick={() => onEnroll(course)}
                disabled={course.capacity - course.enrollments_count <= 0}
                style={{
                  ...styles.primaryBtn,
                  opacity: course.capacity - course.enrollments_count <= 0 ? 0.5 : 1,
                  cursor: course.capacity - course.enrollments_count <= 0 ? 'not-allowed' : 'pointer'
                }}
              >
                {course.capacity - course.enrollments_count <= 0 ? 'Course Full' : 'Enroll Now'}
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}