import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/UserContext';
import TeacherCourseList from './TeacherCourseList';
import CourseStudents from './CourseStudents';
// TeacherDashboard.js - Main teacher view
function TeacherDashboard() {
  const { user } = useAuth();
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [selectedCourseName, setSelectedCourseName] = useState('');

  if (selectedCourseId) {
    return (
      <CourseStudents
        courseId={selectedCourseId}
        courseName={selectedCourseName}
        onBack={() => setSelectedCourseId(null)}
      />
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Teacher Dashboard</h1>
        <p>Welcome, {user?.name}</p>
      </div>
      <h2>Your Assigned Courses</h2>
      <TeacherCourseList
        onSelectCourse={(courseId, courseName) => {
          setSelectedCourseId(courseId);
          setSelectedCourseName(courseName);
        }}
      />
    </div>
  );
}