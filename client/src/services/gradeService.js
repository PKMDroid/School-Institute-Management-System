export const gradeService = {
  getStudentGrades: async (studentId, token) => {
    const response = await fetch(`http://localhost:5000/api/grades/student/${studentId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Failed to fetch grades');
    return response.json();
  },

  getCourseGrades: async (courseId, token) => {
    const response = await fetch(`http://localhost:5000/api/grades/course/${courseId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Failed to fetch course grades');
    return response.json();
  },

  submitGrade: async (enrollmentId, grade, token) => {
    const response = await fetch(`http://localhost:5000/api/grades/${enrollmentId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ grade })
    });
    if (!response.ok) throw new Error('Failed to submit grade');
    return response.json();
  }
};
