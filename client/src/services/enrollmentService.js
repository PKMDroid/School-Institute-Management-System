export const enrollmentService = {
  getPending: async (token) => {
    const response = await fetch('http://localhost:5000/api/enrollments?status=pending', {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Failed to fetch pending enrollments');
    return response.json();
  },

  getStudentEnrollments: async (studentId, token) => {
    const response = await fetch(`http://localhost:5000/api/enrollments/student/${studentId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Failed to fetch enrollments');
    return response.json();
  },

  create: async (courseId, token) => {
    const response = await fetch('http://localhost:5000/api/enrollments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ course_id: courseId })
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to enroll');
    }
    return response.json();
  },

  approve: async (enrollmentId, token) => {
    const response = await fetch(`http://localhost:5000/api/enrollments/${enrollmentId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ status: 'approved' })
    });
    if (!response.ok) throw new Error('Failed to approve enrollment');
    return response.json();
  },

  reject: async (enrollmentId, token) => {
    const response = await fetch(`http://localhost:5000/api/enrollments/${enrollmentId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ status: 'rejected' })
    });
    if (!response.ok) throw new Error('Failed to reject enrollment');
    return response.json();
  }
};
export default enrollmentService;
