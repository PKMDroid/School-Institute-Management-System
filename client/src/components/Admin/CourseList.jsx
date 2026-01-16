function AdminDashboard() {
  const { user, logout } = useAuth();
  const [courses, setCourses] = useState([
    { id: 1, code: 'CS101', name: 'Intro to CS', description: 'Learn programming basics', teacher_id: 2, capacity: 30 },
    { id: 2, code: 'MATH201', name: 'Calculus II', description: 'Advanced calculus concepts', teacher_id: 3, capacity: 25 }
  ]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleCreateCourse = async (formData) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newCourse = {
        id: Math.max(...courses.map(c => c.id), 0) + 1,
        ...formData,
        capacity: parseInt(formData.capacity),
        teacher_id: parseInt(formData.teacher_id)
      };

      setCourses([...courses, newCourse]);
      setMessage('✓ Course created successfully');
      setShowForm(false);
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(`✗ Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCourse = async (courseId) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setCourses(courses.filter(c => c.id !== courseId));
      setMessage('✓ Course deleted successfully');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(`✗ Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome, {user?.name}</p>
        </div>
      </div>

      {message && (
        <div style={message.includes('✓') ? styles.successAlert : styles.errorAlert}>
          {message}
        </div>
      )}

      <div style={styles.sectionHeader}>
        <h2>Manage Courses</h2>
        <button
          onClick={() => setShowForm(true)}
          style={styles.primaryBtn}
        >
          + Create New Course
        </button>
      </div>

      <CourseList
        courses={courses}
        onDelete={handleDeleteCourse}
        loading={loading}
      />

      {showForm && (
        <CourseForm
          onSubmit={handleCreateCourse}
          onCancel={() => setShowForm(false)}
          loading={loading}
        />
      )}
    </div>
  );
}