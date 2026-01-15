import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/UserContext';
import gradeService from '../../services/gradeService';
// GradeForm.js - Form for teachers to input or update student grades
export default
function GradeForm({ enrollmentId, studentName, currentGrade, onSubmit, onCancel }) {
  const [grade, setGrade] = useState(currentGrade || '');
  const [error, setError] = useState('');

  const validateGrade = (value) => {
    if (!value && value !== 0) {
      return 'Grade is required';
    }
    const num = parseFloat(value);
    if (isNaN(num)) {
      return 'Grade must be a number';
    }
    if (num < 0 || num > 100) {
      return 'Grade must be between 0 and 100';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateGrade(grade);
    if (validationError) {
      setError(validationError);
      return;
    }
    await onSubmit(enrollmentId, parseFloat(grade));
  };

  return (
    <div style={styles.formOverlay}>
      <div style={styles.formModal}>
        <h3>Enter Grade for {studentName}</h3>
        {error && <div style={styles.error}>{error}</div>}
        <input
          type="number"
          min="0"
          max="100"
          step="0.5"
          value={grade}
          onChange={(e) => {
            setGrade(e.target.value);
            setError('');
          }}
          placeholder="0-100"
          style={styles.input}
          autoFocus
        />
        <div style={styles.formButtons}>
          <button onClick={handleSubmit} style={{ ...styles.button, ...styles.saveBtn }}>
            Submit Grade
          </button>
          <button onClick={onCancel} style={{ ...styles.button, ...styles.cancelBtn }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}