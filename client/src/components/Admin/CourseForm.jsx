function CourseForm({ onSubmit, onCancel, loading }) {
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    description: '',
    teacher_id: '',
    capacity: ''
  });
  const [errors, setErrors] = useState({});

  // Validation function
  const validateForm = () => {
    const newErrors = {};

    // Course code validation
    if (!formData.code) {
      newErrors.code = 'Course code is required';
    } else if (formData.code.length < 3) {
      newErrors.code = 'Course code must be at least 3 characters';
    } else if (!/^[A-Z]{2,4}\d{3}$/.test(formData.code)) {
      newErrors.code = 'Format: e.g., CS101, MATH201';
    }

    // Course name validation
    if (!formData.name) {
      newErrors.name = 'Course name is required';
    } else if (formData.name.length < 3) {
      newErrors.name = 'Course name must be at least 3 characters';
    }

    // Description validation
    if (!formData.description) {
      newErrors.description = 'Description is required';
    }

    // Teacher ID validation
    if (!formData.teacher_id) {
      newErrors.teacher_id = 'Teacher is required';
    } else if (!/^\d+$/.test(formData.teacher_id)) {
      newErrors.teacher_id = 'Teacher ID must be a number';
    }

    // Capacity validation
    if (!formData.capacity) {
      newErrors.capacity = 'Capacity is required';
    } else if (!/^\d+$/.test(formData.capacity)) {
      newErrors.capacity = 'Capacity must be a number';
    } else if (parseInt(formData.capacity) < 1) {
      newErrors.capacity = 'Capacity must be at least 1';
    } else if (parseInt(formData.capacity) > 500) {
      newErrors.capacity = 'Capacity cannot exceed 500';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
      setFormData({ code: '', name: '', description: '', teacher_id: '', capacity: '' });
    }
  };

  return (
    <div style={styles.formOverlay}>
      <div style={styles.formModal}>
        <h3>Create New Course</h3>

        <div style={styles.formGroup}>
          <label style={styles.label}>Course Code *</label>
          <input
            type="text"
            name="code"
            placeholder="e.g., CS101"
            value={formData.code}
            onChange={handleChange}
            style={{ ...styles.input, borderColor: errors.code ? '#e74c3c' : '#ddd' }}
            disabled={loading}
          />
          {errors.code && <span style={styles.errorText}>{errors.code}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Course Name *</label>
          <input
            type="text"
            name="name"
            placeholder="e.g., Introduction to Computer Science"
            value={formData.name}
            onChange={handleChange}
            style={{ ...styles.input, borderColor: errors.name ? '#e74c3c' : '#ddd' }}
            disabled={loading}
          />
          {errors.name && <span style={styles.errorText}>{errors.name}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Description *</label>
          <textarea
            name="description"
            placeholder="Course description"
            value={formData.description}
            onChange={handleChange}
            style={{ ...styles.input, ...styles.textarea, borderColor: errors.description ? '#e74c3c' : '#ddd' }}
            disabled={loading}
            rows="3"
          />
          {errors.description && <span style={styles.errorText}>{errors.description}</span>}
        </div>

        <div style={styles.twoColumns}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Teacher ID *</label>
            <input
              type="number"
              name="teacher_id"
              placeholder="e.g., 5"
              value={formData.teacher_id}
              onChange={handleChange}
              style={{ ...styles.input, borderColor: errors.teacher_id ? '#e74c3c' : '#ddd' }}
              disabled={loading}
            />
            {errors.teacher_id && <span style={styles.errorText}>{errors.teacher_id}</span>}
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Capacity *</label>
            <input
              type="number"
              name="capacity"
              placeholder="e.g., 30"
              value={formData.capacity}
              onChange={handleChange}
              style={{ ...styles.input, borderColor: errors.capacity ? '#e74c3c' : '#ddd' }}
              disabled={loading}
              min="1"
              max="500"
            />
            {errors.capacity && <span style={styles.errorText}>{errors.capacity}</span>}
          </div>
        </div>

        <div style={styles.formButtons}>
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              ...styles.button,
              ...styles.saveBtn,
              opacity: loading ? 0.6 : 1,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Creating...' : 'Create Course'}
          </button>
          <button
            onClick={onCancel}
            disabled={loading}
            style={{ ...styles.button, ...styles.cancelBtn }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}