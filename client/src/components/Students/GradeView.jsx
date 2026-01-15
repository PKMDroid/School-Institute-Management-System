import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/UserContext';
import gradeService from '../../services/gradeService';
import styles from '../../styles/components/Students/GradeViewStyles';
// GradeView.jsx - View for students to see their grades
export default
function GradesView() {
  const { user, token } = useAuth();
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [average, setAverage] = useState(0);

  useEffect(() => {
    fetchGrades();
  }, []);

  const fetchGrades = async () => {
    setLoading(true);
    try {
      const data = await gradeService.getStudentGrades(user?.id, token);
      const gradesData = data.data || data;
      setGrades(gradesData);

      // Calculate average
      const validGrades = gradesData.filter(g => g.grade !== null);
      if (validGrades.length > 0) {
        const avg = validGrades.reduce((sum, g) => sum + g.grade, 0) / validGrades.length;
        setAverage(avg.toFixed(2));
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading your grades...</div>;
  if (error) return <div style={styles.error}>Error: {error}</div>;

  return (
    <div>
      {average > 0 && (
        <div style={styles.averageBox}>
          <p><strong>Grade Average:</strong> {average}%</p>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr style={styles.tableHeader}>
            <th>Course</th>
            <th>Grade</th>
            <th>Performance</th>
          </tr>
        </thead>
        <tbody>
          {grades.map(grade => (
            <tr key={grade.enrollment_id}>
              <td>{grade.course_name}</td>
              <td style={styles.gradeCell}>
                <strong>{grade.grade !== null ? grade.grade : 'Not graded'}</strong>
              </td>
              <td>
                {grade.grade === null ? (
                  <span>Pending</span>
                ) : (
                  <span style={{
                    color: grade.grade >= 80 ? '#27ae60' : grade.grade >= 70 ? '#f39c12' : '#e74c3c'
                  }}>
                    {grade.grade >= 80 ? 'Excellent' : grade.grade >= 70 ? 'Good' : 'Needs Improvement'}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}