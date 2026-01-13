import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/UserContext';
import courseService from '../../services/courseService';
// TeacherCourseList.js - List of courses assigned to the teacher
export default
// TeacherCourseList.js
function TeacherCourseList({ onSelectCourse }) {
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
      const data = await courseService.getAll(token);
      setCourses(data.data || data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={styles.container}>Loading courses...</div>;
  if (error) return <div style={styles.container}><div style={styles.error}>Error: {error}</div></div>;

  return (
    <div style={styles.gridContainer}>
      {courses.length === 0 ? (
        <p>No courses assigned</p>
      ) : (
        courses.map(course => (
          <div key={course.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <h3 style={{ margin: 0 }}>{course.code}</h3>
            </div>
            <div style={styles.cardBody}>
              <p style={{ marginBottom: '10px' }}><strong>{course.name}</strong></p>
              <p style={{ color: '#666', fontSize: '14px' }}>{course.description}</p>
              <p><strong>Capacity:</strong> {course.capacity}</p>
            </div>
            <div style={styles.cardFooter}>
              <button
                onClick={() => onSelectCourse(course.id, course.name)}
                style={styles.primaryBtn}
              >
                View Students & Grades
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}