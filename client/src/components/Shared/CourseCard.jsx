export default function CourseCard({ course, actions }) {
  return (
    <div className="card fade-in">
      <h3 style={{ marginBottom: '8px', fontSize: '18px' }}>{course.title}</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px' }}>
        {course.description}
      </p>
      {actions && (
        <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
          {actions}
        </div>
      )}
    </div>
  );
}
