import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/UserContext';
// EnrollmentForm.js - Formik validation for course enrollment
function EnrollmentForm({ course, onEnroll, onCancel, loading }) {
  const [error, setError] = useState('');
  const [agreed, setAgreed] = useState(false);

  const handleEnroll = async () => {
    if (!agreed) {
      setError('Please acknowledge the terms and conditions');
      return;
    }
    await onEnroll(course.id);
  };

  return (
    <div style={styles.formOverlay}>
      <div style={styles.formModal}>
        <h3>Enroll in {course.name}</h3>
        {error && <div style={styles.error}>{error}</div>}
        
        <div style={styles.enrollmentInfo}>
          <p><strong>Course Code:</strong> {course.code}</p>
          <p><strong>Description:</strong> {course.description}</p>
          <p><strong>Available Seats:</strong> {course.capacity - course.enrollments_count}</p>
        </div>

        <label style={styles.checkboxLabel}>
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              setError('');
            }}
          />
          I understand that enrolling in this course is subject to admin approval
        </label>

        <div style={styles.formButtons}>
          <button
            onClick={handleEnroll}
            disabled={loading}
            style={{ ...styles.button, ...styles.saveBtn }}
          >
            {loading ? 'Enrolling...' : 'Confirm Enrollment'}
          </button>
          <button onClick={onCancel} style={{ ...styles.button, ...styles.cancelBtn }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}