function App() {
  const [userRole, setUserRole] = useState('teacher');

  return (
    <div>
      <div style={styles.roleSelector}>
        <button
          onClick={() => setUserRole('teacher')}
          style={{
            ...styles.roleBtn,
            backgroundColor: userRole === 'teacher' ? '#3498db' : '#ecf0f1'
          }}
        >
          Teacher View
        </button>
        <button
          onClick={() => setUserRole('student')}
          style={{
            ...styles.roleBtn,
            backgroundColor: userRole === 'student' ? '#3498db' : '#ecf0f1'
          }}
        >
          Student View
        </button>
      </div>
      {userRole === 'teacher' ? <TeacherDashboard /> : <StudentDashboard />}
    </div>
  );
}