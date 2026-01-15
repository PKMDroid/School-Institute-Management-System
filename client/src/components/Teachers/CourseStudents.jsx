import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/UserContext';
import courseService from '../../services/courseService';
import gradeService from '../../services/gradeService';
import GradeForm from './GradeForm';
// CourseStudents.js - Display and manage student grades
function CourseStudents({ courseId, courseName, onBack }) {
  const { token } = useAuth();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchStudents();
  }, [courseId]);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const data = await courseService.getStudents(courseId, token);
      setStudents(data.data || data);
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleGradeSubmit = async (enrollmentId, grade) => {
    try {
      await gradeService.submitGrade(enrollmentId, grade, token);
      setMessage('✓ Grade submitted successfully');
      setEditingId(null);
      fetchStudents();
    } catch (err) {
      setMessage(`✗ Error: ${err.message}`);
    }
  };

  if (loading) return <div style={styles.container}>Loading students...</div>;

  return (
    <div style={styles.container}>
      <button onClick={onBack} style={styles.backBtn}>← Back to Courses</button>
      <h2>{courseName} - Student Grades</h2>
      {message && <div style={styles.successAlert}>{message}</div>}

      {students.length === 0 ? (
        <p>No students enrolled in this course</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeader}>
              <th>Student Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Grade</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.enrollment_id}>
                <td>{student.student_name}</td>
                <td>{student.student_email}</td>
                <td>
                  <span style={{
                    ...styles.badge,
                    backgroundColor: student.status === 'approved' ? '#27ae60' : '#f39c12'
                  }}>
                    {student.status}
                  </span>
                </td>
                <td style={styles.gradeCell}>
                  <strong>{student.grade !== null ? student.grade : 'No grade'}</strong>
                </td>
                <td>
                  <button
                    onClick={() => setEditingId(student.enrollment_id)}
                    style={{ ...styles.button, ...styles.editBtn }}
                  >
                    Enter Grade
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {editingId && (
        <GradeForm
          enrollmentId={editingId}
          studentName={students.find(s => s.enrollment_id === editingId)?.student_name}
          currentGrade={students.find(s => s.enrollment_id === editingId)?.grade}
          onSubmit={handleGradeSubmit}
          onCancel={() => setEditingId(null)}
        />
      )}
    </div>
  );
}