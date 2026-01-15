export const courseService = {
  getAll: async (token) => {
    const response = await fetch('http://localhost:5000/api/courses', {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Failed to fetch courses');
    return response.json();
  },

  getById: async (id, token) => {
    const response = await fetch(`http://localhost:5000/api/courses/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Failed to fetch course');
    return response.json();
  },

  create: async (courseData, token) => {
    const response = await fetch('http://localhost:5000/api/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(courseData)
    });
    if (!response.ok) throw new Error('Failed to create course');
    return response.json();
  },

  delete: async (id, token) => {
    const response = await fetch(`http://localhost:5000/api/courses/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Failed to delete course');
    return response.json();
  },

  getStudents: async (courseId, token) => {
    const response = await fetch(`http://localhost:5000/api/courses/${courseId}/students`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Failed to fetch students');
    return response.json();
  }
};