import React, { useState } from 'react';
import styles from '../../styles/components/Admin/CourseCardStyles';
// CourseCard.jsx - Card component to display course details for admin
export default
function CourseCard({ course, onDelete, loading }) {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = async () => {
    await onDelete(course.id);
    setShowConfirm(false);
  };

  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <h3 style={{ margin: 0 }}>{course.code}</h3>
        <span style={styles.badge}>{course.capacity} seats</span>
      </div>

      <div style={styles.cardBody}>
        <p style={{ marginBottom: '5px' }}>
          <strong>{course.name}</strong>
        </p>
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '10px' }}>
          {course.description}
        </p>
        <p style={{ fontSize: '13px', color: '#999' }}>
          Teacher ID: {course.teacher_id}
        </p>
      </div>

      <div style={styles.cardFooter}>
        {showConfirm ? (
          <>
            <p style={{ margin: '0 0 10px 0', color: '#e74c3c', fontSize: '14px' }}>
              ⚠️ Confirm deletion?
            </p>
            <button
              onClick={handleDelete}
              disabled={loading}
              style={{ ...styles.actionBtn, ...styles.deleteConfirmBtn }}
            >
              Yes, Delete   
            </button>
            <button
              onClick={() => setShowConfirm(false)}
              style={{ ...styles.actionBtn, ...styles.cancelBtn }}
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            onClick={() => setShowConfirm(true)}
            style={{ ...styles.actionBtn, ...styles.deleteBtn }}
          >
            Delete Course
          </button>
        )}
      </div>
    </div>
  );
}
