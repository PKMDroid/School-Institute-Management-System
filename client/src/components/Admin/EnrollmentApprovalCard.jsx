import React, { useState, useEffect } from 'react';
//import styles from '../../styles/components/Admin/EnrollmentApprovalCardStyles';
function EnrollmentApprovalCard({ enrollment, onApprove, onReject, loading }) {
  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <h3>{enrollment.student_name}</h3>
        <span style={styles.badge}>{enrollment.status}</span>
      </div>
      <div style={styles.cardBody}>
        <p><strong>Email:</strong> {enrollment.student_email}</p>
        <p><strong>Course:</strong> {enrollment.course_name}</p>
        <p><strong>Applied:</strong> {new Date(enrollment.created_at).toLocaleDateString()}</p>
      </div>
      <div style={styles.cardFooter}>
        <button
          onClick={() => onApprove(enrollment.id)}
          disabled={loading}
          style={{ ...styles.button, ...styles.approveBtn }}
        >
          Approve
        </button>
        <button
          onClick={() => onReject(enrollment.id)}
          disabled={loading}
          style={{ ...styles.button, ...styles.rejectBtn }}
        >
          Reject
        </button>
      </div>
    </div>
  );
}

export default EnrollmentApprovalCard;
