const API_URL = 'http://localhost:5000/api';


const getToken = () => localStorage.getItem('access_token');


const fetchWithAuth = async (url, options = {}) => {
  const token = getToken();
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
  };

  const response = await fetch(url, config);
  
  
  if (response.status === 401) {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  }
  
  return response;
};

// Auth
export const authAPI = {
  login: async (username, password) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    
    if (response.ok) {
      const data = await response.json();
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.user));
      return data;
    }
    
    throw new Error('Login failed');
  },

  register: async (username, password, role) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, role }),
    });
    
    if (!response.ok) throw new Error('Registration failed');
    return response.json();
  },

  getCurrentUser: async () => {
    const response = await fetchWithAuth(`${API_URL}/auth/me`);
    if (!response.ok) throw new Error('Failed to get user');
    return response.json();
  },

  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
  },
};

// Courses 
export const coursesAPI = {
  getAll: async () => {
    const response = await fetchWithAuth(`${API_URL}/courses`);
    if (!response.ok) throw new Error('Failed to fetch courses');
    return response.json();
  },

  getOne: async (id) => {
    const response = await fetchWithAuth(`${API_URL}/courses/${id}`);
    if (!response.ok) throw new Error('Failed to fetch course');
    return response.json();
  },

  create: async (courseData) => {
    const response = await fetchWithAuth(`${API_URL}/courses`, {
      method: 'POST',
      body: JSON.stringify(courseData),
    });
    if (!response.ok) throw new Error('Failed to create course');
    return response.json();
  },

  update: async (id, courseData) => {
    const response = await fetchWithAuth(`${API_URL}/courses/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(courseData),
    });
    if (!response.ok) throw new Error('Failed to update course');
    return response.json();
  },

  delete: async (id) => {
    const response = await fetchWithAuth(`${API_URL}/courses/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete course');
    return response.json();
  },
};

// Enrollment
export const enrollmentsAPI = {
  getAll: async () => {
    const response = await fetchWithAuth(`${API_URL}/enrollments`);
    if (!response.ok) throw new Error('Failed to fetch enrollments');
    return response.json();
  },

  create: async (course_id) => {
    const response = await fetchWithAuth(`${API_URL}/enrollments`, {
      method: 'POST',
      body: JSON.stringify({ course_id }),
    });
    if (!response.ok) throw new Error('Failed to enroll');
    return response.json();
  },

  approve: async (id) => {
    const response = await fetchWithAuth(`${API_URL}/enrollments/${id}/approve`, {
      method: 'PATCH',
    });
    if (!response.ok) throw new Error('Failed to approve enrollment');
    return response.json();
  },
};

// Grades 
export const gradesAPI = {
  submit: async (enrollmentId, grade) => {
    const response = await fetchWithAuth(`${API_URL}/grades/enrollments/${enrollmentId}`, {
      method: 'PATCH',
      body: JSON.stringify({ grade }),
    });
    if (!response.ok) throw new Error('Failed to submit grade');
    return response.json();
  },

  get: async (enrollmentId) => {
    const response = await fetchWithAuth(`${API_URL}/grades/enrollments/${enrollmentId}`);
    if (!response.ok) throw new Error('Failed to get grade');
    return response.json();
  },
};