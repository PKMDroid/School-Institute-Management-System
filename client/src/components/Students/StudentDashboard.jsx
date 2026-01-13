import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/UserContext';
import AvailableCourses from './AvailableCourses';
import EnrolledCourses from './EnrolledCourses';
import EnrollmentForm from './EnrollmentForm';
import GradesView from './GradesView';
import enrollmentService from '../../services/enrollmentService';
import styles from '../../styles/components/Students/StudentDashboardStyles';

// StudentDashboard.js - Main student view
function StudentDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('available');
  const [enrollmentCourse, setEnrollmentCourse] = useState(null);
  const [enrollMessage, setEnrollMessage] = useState('');
  const [enrollLoading, setEnrollLoading] = useState(false);

  const handleEnroll = async (courseId) => {
    setEnrollLoading(true);
    try {
      await enrollmentService.create(courseId, 'mock-token');
      setEnrollMessage('✓ Enrollment request submitted! Awaiting admin approval.');
      setEnrollmentCourse(null);
      setTimeout(() => setEnrollMessage(''), 4000);
    } catch (err) {
      setEnrollMessage(`✗ Error: ${err.message}`);
    } finally {
      setEnrollLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Student Dashboard</h1>
        <p>Welcome, {user?.name}</p>
      </div>

      {enrollMessage && <div style={styles.successAlert}>{enrollMessage}</div>}

      <div style={styles.tabs}>
        <button
          onClick={() => setActiveTab('available')}
          style={{
            ...styles.tabBtn,
            backgroundColor: activeTab === 'available' ? '#3498db' : '#ecf0f1'
          }}
        >
          Available Courses
        </button>
        <button
          onClick={() => setActiveTab('enrolled')}
          style={{
            ...styles.tabBtn,
            backgroundColor: activeTab === 'enrolled' ? '#3498db' : '#ecf0f1'
          }}
        >
          My Enrollments
        </button>
        <button
          onClick={() => setActiveTab('grades')}
          style={{
            ...styles.tabBtn,
            backgroundColor: activeTab === 'grades' ? '#3498db' : '#ecf0f1'
          }}
        >
          My Grades
        </button>
      </div>

      {activeTab === 'available' && (
        <div>
          <h2>Browse Available Courses</h2>
          <AvailableCourses onEnroll={setEnrollmentCourse} />
        </div>
      )}

      {activeTab === 'enrolled' && (
        <div>
          <h2>My Enrolled Courses</h2>
          <EnrolledCourses />
        </div>
      )}

      {activeTab === 'grades' && (
        <div>
          <h2>My Grades</h2>
          <GradesView />
        </div>
      )}

      {enrollmentCourse && (
        <EnrollmentForm
          course={enrollmentCourse}
          onEnroll={handleEnroll}
          onCancel={() => setEnrollmentCourse(null)}
          loading={enrollLoading}
        />
      )}
    </div>
  );
}
export default StudentDashboard;