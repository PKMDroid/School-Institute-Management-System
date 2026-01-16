import { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import CourseCard from '../../Shared/CourseCard';
import LoadingSpinner from '../../Shared/LoadingSpinner';

export default function TeacherDashboard() {
  const { token } = useAuth();
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/courses', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setCourses(data);
      }
    } catch (error) {
      console.error('Error:', error);
    }
    setLoading(false);
  };

  const handleViewStudents = (course) => {
    setSelectedCourse(course);
    // Mock students data
    setStudents([
      { id: 1, name: 'Alice Johnson', email: 'alice@test.com', grade: 85 },
      { id: 2, name: 'Bob Smith', email: 'bob@test.com', grade: 92 },
      { id: 3, name: 'Carol White', email: 'carol@test.com', grade: null }
    ]);
  };

  const handleGradeSubmit = (studentId, newGrade) => {
    setStudents(students.map(s => 
      s.id === studentId ? { ...s, grade: newGrade } : s
    ));
    alert('Grade submitted successfully!');
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="fade-in">
      <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Teacher Dashboard</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
        Manage your courses and submit grades
      </p>

      {/* Stats */}
      <div className="grid grid-2" style={{ marginBottom: '32px' }}>
        <div className="stat-card">
          <h3>{courses.length}</h3>
          <p>My Courses</p>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
          <h3>{students.length}</h3>
          <p>Total Students</p>
        </div>
      </div>

      {!selectedCourse ? (
        <>
          <h2 style={{ marginBottom: '16px' }}>My Courses</h2>
          <div className="grid grid-2">
            {courses.map(course => (
              <CourseCard 
                key={course.id}
                course={course}
                actions={
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleViewStudents(course)}
                  >
                    View Students & Grades
                  </button>
                }
              />
            ))}
            {courses.length === 0 && (
              <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '40px' }}>
                No courses assigned yet.
              </p>
            )}
          </div>
        </>
      ) : (
        <div className="card">
          <button 
            onClick={() => setSelectedCourse(null)}
            className="btn btn-secondary"
            style={{ marginBottom: '24px' }}
          >
            ← Back to Courses
          </button>

          <h2 style={{ marginBottom: '24px' }}>{selectedCourse.title} - Students</h2>

          <table className="table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Email</th>
                <th>Current Grade</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>
                    {student.grade ? (
                      <span className="badge badge-success">{student.grade}%</span>
                    ) : (
                      <span className="badge badge-warning">Not Graded</span>
                    )}
                  </td>
                  <td>
                    <button 
                      className="btn btn-primary"
                      onClick={() => {
                        const grade = prompt('Enter grade (0-100):', student.grade || '');
                        if (grade && !isNaN(grade) && grade >= 0 && grade <= 100) {
                          handleGradeSubmit(student.id, parseInt(grade));
                        }
                      }}
                    >
                      {student.grade ? 'Update Grade' : 'Submit Grade'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}