import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/UserContext';
import enrollmentService from '../../services/enrollmentService';
import EnrollmentApprovalCard from './EnrollmentApprovalCard';
import styles from '../../styles/components/Admin/EnrollmentRequestsStyles';
// EnrollmentRequests.js - Admin view for managing enrollment requests
export default
 function EnrollmentRequests() {
  const { token } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchPendingEnrollments();
  }, [token]);

  const fetchPendingEnrollments = async () => {
    setLoading(true);
    try {
      const data = await enrollmentService.getPending(token);
      setEnrollments(data.data || data);
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (enrollmentId) => {
    try {
      await enrollmentService.approve(enrollmentId, token);
      setMessage('Enrollment approved!');
      fetchPendingEnrollments();
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    }
  };

  const handleReject = async (enrollmentId) => {
    try {
      await enrollmentService.reject(enrollmentId, token);
      setMessage('Enrollment rejected!');
      fetchPendingEnrollments();
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    }
  };

  if (loading) return <div style={styles.container}>Loading...</div>;

  return (
    <div style={styles.container}>
      <h2>Pending Enrollment Requests</h2>
      {message && <div style={styles.alert}>{message}</div>}

      {enrollments.length === 0 ? (
        <p>No pending enrollment requests</p>
      ) : (
        <div style={styles.gridContainer}>
          {enrollments.map(enrollment => (
            <EnrollmentApprovalCard
              key={enrollment.id}
              enrollment={enrollment}
              onApprove={handleApprove}
              onReject={handleReject}
              loading={loading}
            />
          ))}
        </div>
      )}
    </div>
  );
}