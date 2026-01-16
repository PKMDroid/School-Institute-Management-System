import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import EnrollmentRequests from "./EnrollmentRequests";
import CourseForm from "./CourseForm";
import CourseList from "./CourseList";

/**
 * AdminDashboard.jsx
 * Main admin interface for managing courses and enrollment requests
 * Features:
 * - View all courses in grid layout
 * - Create new courses with validation
 * - Delete courses with confirmation
 * - View and manage pending enrollment requests
 * - Tab-based navigation between courses and enrollments
 */

function AdminDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("courses");
  const [courses, setCourses] = useState([
    {
      id: 1,
      code: "CS101",
      name: "Introduction to Computer Science",
      description: "Learn the fundamentals of programming and computer science concepts",
      teacher_id: 2,
      capacity: 30,
      created_at: "2024-01-15"
    },
    {
      id: 2,
      code: "MATH201",
      name: "Calculus II",
      description: "Advanced calculus covering integrals, series, and applications",
      teacher_id: 3,
      capacity: 25,
      created_at: "2024-01-16"
    },
    {
      id: 3,
      code: "PHYS301",
      name: "Physics III - Quantum Mechanics",
      description: "Explore quantum mechanics principles and wave functions",
      teacher_id: 4,
      capacity: 20,
      created_at: "2024-01-17"
    }
  ]);
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success" or "error"
  const [enrollmentCount, setEnrollmentCount] = useState(0);

  // Simulate fetching enrollment count
  useEffect(() => {
    // In real app, this would fetch from API
    setEnrollmentCount(5);
  }, []);

  /**
   * Handle course creation
   * Validates form data and adds new course to list
   */
  const handleCreateCourse = async (formData) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Create new course object
      const newCourse = {
        id: Math.max(...courses.map((c) => c.id), 0) + 1,
        code: formData.code,
        name: formData.name,
        description: formData.description,
        teacher_id: parseInt(formData.teacher_id),
        capacity: parseInt(formData.capacity),
        created_at: new Date().toISOString().split("T")[0]
      };

      // Add to state
      setCourses([...courses, newCourse]);
      setMessage(`✓ Course '${newCourse.name}' created successfully!`);
      setMessageType("success");
      setShowCourseForm(false);

      // Clear message after 4 seconds
      setTimeout(() => setMessage(""), 4000);
    } catch (err) {
      setMessage(`✗ Error creating course: ${err.message}`);
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle course deletion
   * Removes course from list with confirmation
   */
  const handleDeleteCourse = async (courseId) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      const deletedCourse = courses.find((c) => c.id === courseId);
      setCourses(courses.filter((c) => c.id !== courseId));
      setMessage(`✓ Course '${deletedCourse.name}' deleted successfully!`);
      setMessageType("success");

      // Clear message after 4 seconds
      setTimeout(() => setMessage(""), 4000);
    } catch (err) {
      setMessage(`✗ Error deleting course: ${err.message}`);
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-container">
      {/* Header Section */}
      <div className="header">
        <div>
          <h1>👨‍💼 Admin Dashboard</h1>
          <p>Welcome, {user?.name}! Manage courses and student enrollments.</p>
        </div>
        <div className="header-stats">
          <div className="stat-box">
            <div className="stat-number">{courses.length}</div>
            <div className="stat-label">Active Courses</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">{enrollmentCount}</div>
            <div className="stat-label">Pending Enrollments</div>
          </div>
        </div>
      </div>

      {/* Alert Messages */}
      {message && (
        <div className={messageType === "success" ? "success-alert" : "error-alert"}>
          {message}
        </div>
      )}

      {/* Tab Navigation */}
      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === "courses" ? "active" : ""}`}
          onClick={() => setActiveTab("courses")}
        >
          📚 Manage Courses
        </button>
        <button
          className={`tab-btn ${activeTab === "enrollments" ? "active" : ""}`}
          onClick={() => setActiveTab("enrollments")}
        >
          📋 Enrollment Requests
          {enrollmentCount > 0 && <span className="badge-dot">{enrollmentCount}</span>}
        </button>
      </div>

      {/* Content Section */}
      {activeTab === "courses" && (
        <div className="tab-content">
          {/* Courses Header */}
          <div className="section-header">
            <h2>Manage Courses</h2>
            <button
              className="primary-btn"
              onClick={() => setShowCourseForm(true)}
            >
              + Create New Course
            </button>
          </div>

          {/* Courses List */}
          {courses.length === 0 ? (
            <div className="empty-state">
              <p>📭 No courses yet</p>
              <p>Create your first course to get started!</p>
              <button
                className="primary-btn"
                onClick={() => setShowCourseForm(true)}
              >
                Create Course
              </button>
            </div>
          ) : (
            <CourseList
              courses={courses}
              onDelete={handleDeleteCourse}
              loading={loading}
            />
          )}
        </div>
      )}

      {activeTab === "enrollments" && (
        <div className="tab-content">
          {/* Enrollments Header */}
          <div className="section-header">
            <h2>Pending Enrollment Requests</h2>
            <span className="badge">{enrollmentCount} pending</span>
          </div>

          {/* Enrollments Component */}
          <EnrollmentRequests />
        </div>
      )}

      {/* Course Form Modal */}
      {showCourseForm && (
        <CourseForm
          onSubmit={handleCreateCourse}
          onCancel={() => setShowCourseForm(false)}
          loading={loading}
        />
      )}
    </div>
  );
}

// ==================== COURSE FORM COMPONENT ====================
/**
 * CourseForm.jsx
 * Modal form for creating new courses with validation
 */
export function CourseForm({ onSubmit, onCancel, loading }) {
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    description: "",
    teacher_id: "",
    capacity: ""
  });
  const [errors, setErrors] = useState({});

  /**
   * Validate form data
   * Rules:
   * - Code: Required, 3+ chars, format: CS101
   * - Name: Required, 3+ chars
   * - Description: Required
   * - Teacher ID: Required, must be number
   * - Capacity: Required, 1-500 range
   */
  const validateForm = () => {
    const newErrors = {};

    // Course code validation
    if (!formData.code) {
      newErrors.code = "Course code is required";
    } else if (formData.code.length < 3) {
      newErrors.code = "Course code must be at least 3 characters";
    } else if (!/^[A-Z]{2,4}\d{3}$/.test(formData.code)) {
      newErrors.code = "Format: e.g., CS101, MATH201 (letters + 3 digits)";
    }

    // Course name validation
    if (!formData.name) {
      newErrors.name = "Course name is required";
    } else if (formData.name.length < 3) {
      newErrors.name = "Course name must be at least 3 characters";
    } else if (formData.name.length > 100) {
      newErrors.name = "Course name cannot exceed 100 characters";
    }

    // Description validation
    if (!formData.description) {
      newErrors.description = "Description is required";
    } else if (formData.description.length < 10) {
      newErrors.description = "Description must be at least 10 characters";
    }

    // Teacher ID validation
    if (!formData.teacher_id) {
      newErrors.teacher_id = "Teacher is required";
    } else if (!/^\d+$/.test(formData.teacher_id)) {
      newErrors.teacher_id = "Teacher ID must be a number";
    } else if (parseInt(formData.teacher_id) < 1) {
      newErrors.teacher_id = "Teacher ID must be greater than 0";
    }

    // Capacity validation
    if (!formData.capacity) {
      newErrors.capacity = "Capacity is required";
    } else if (!/^\d+$/.test(formData.capacity)) {
      newErrors.capacity = "Capacity must be a number";
    } else {
      const cap = parseInt(formData.capacity);
      if (cap < 1) {
        newErrors.capacity = "Capacity must be at least 1";
      } else if (cap > 500) {
        newErrors.capacity = "Capacity cannot exceed 500";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle input change
   * Updates form state and clears field error
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
      setFormData({
        code: "",
        name: "",
        description: "",
        teacher_id: "",
        capacity: ""
      });
    }
  };

  return (
    <div className="form-overlay">
      <div className="form-modal">
        <h3>Create New Course</h3>

        {/* Course Code Field */}
        <div className="form-group">
          <label className="label">Course Code *</label>
          <input
            type="text"
            name="code"
            placeholder="e.g., CS101"
            value={formData.code}
            onChange={handleChange}
            className={`input ${errors.code ? "input-error" : ""}`}
            disabled={loading}
            maxLength="10"
            autoFocus
          />
          {errors.code && <span className="error-text">{errors.code}</span>}
          <small className="hint">Format: 2-4 letters + 3 digits</small>
        </div>

        {/* Course Name Field */}
        <div className="form-group">
          <label className="label">Course Name *</label>
          <input
            type="text"
            name="name"
            placeholder="e.g., Introduction to Computer Science"
            value={formData.name}
            onChange={handleChange}
            className={`input ${errors.name ? "input-error" : ""}`}
            disabled={loading}
            maxLength="100"
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
          <small className="hint">{formData.name.length}/100 characters</small>
        </div>

        {/* Description Field */}
        <div className="form-group">
          <label className="label">Description *</label>
          <textarea
            name="description"
            placeholder="Describe what students will learn in this course"
            value={formData.description}
            onChange={handleChange}
            className={`input textarea ${errors.description ? "input-error" : ""}`}
            disabled={loading}
            rows="3"
            maxLength="500"
          />
          {errors.description && <span className="error-text">{errors.description}</span>}
          <small className="hint">{formData.description.length}/500 characters</small>
        </div>

        {/* Two Column Layout for Teacher ID and Capacity */}
        <div className="two-columns">
          {/* Teacher ID Field */}
          <div className="form-group">
            <label className="label">Teacher ID *</label>
            <input
              type="number"
              name="teacher_id"
              placeholder="e.g., 5"
              value={formData.teacher_id}
              onChange={handleChange}
              className={`input ${errors.teacher_id ? "input-error" : ""}`}
              disabled={loading}
              min="1"
            />
            {errors.teacher_id && <span className="error-text">{errors.teacher_id}</span>}
          </div>

          {/* Capacity Field */}
          <div className="form-group">
            <label className="label">Capacity *</label>
            <input
              type="number"
              name="capacity"
              placeholder="e.g., 30"
              value={formData.capacity}
              onChange={handleChange}
              className={`input ${errors.capacity ? "input-error" : ""}`}
              disabled={loading}
              min="1"
              max="500"
            />
            {errors.capacity && <span className="error-text">{errors.capacity}</span>}
            <small className="hint">1-500 students</small>
          </div>
        </div>

        {/* Form Buttons */}
        <div className="form-buttons">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="primary-btn"
            style={{ opacity: loading ? 0.6 : 1 }}
          >
            {loading ? "Creating..." : "Create Course"}
          </button>
          <button
            onClick={onCancel}
            disabled={loading}
            className="secondary-btn"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

// ==================== COURSE LIST COMPONENT ====================
/**
 * CourseList.jsx
 * Displays courses in responsive grid layout
 */
function CourseList({ courses, onDelete, loading }) {
  if (courses.length === 0) {
    return (
      <div className="empty-state">
        <p>📭 No courses found</p>
      </div>
    );
  }

  return (
    <div className="grid-container">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          onDelete={onDelete}
          loading={loading}
        />
      ))}
    </div>
  );
}

// ==================== COURSE CARD COMPONENT ====================
/**
 * CourseCard.jsx
 * Individual course card with delete functionality
 */
function CourseCard({ course, onDelete, loading }) {
  const [showConfirm, setShowConfirm] = useState(false);

  /**
   * Handle delete confirmation
   */
  const handleDelete = async () => {
    await onDelete(course.id);
    setShowConfirm(false);
  };

  return (
    <div className="card">
      {/* Card Header */}
      <div className="card-header">
        <div>
          <h3>{course.code}</h3>
          <small>{course.created_at}</small>
        </div>
        <span className="badge">{course.capacity} seats</span>
      </div>

      {/* Card Body */}
      <div className="card-body">
        <p className="course-name">{course.name}</p>
        <p className="course-description">{course.description}</p>
        <div className="course-meta">
          <span>👨‍🏫 Teacher ID: {course.teacher_id}</span>
        </div>
      </div>

      {/* Card Footer */}
      <div className="card-footer">
        {showConfirm ? (
          <div className="confirmation">
            <p className="warning">⚠️ Are you sure? This action cannot be undone.</p>
            <div className="confirmation-buttons">
              <button
                onClick={handleDelete}
                disabled={loading}
                className="danger-btn delete-confirm"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="secondary-btn"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowConfirm(true)}
            className="danger-btn"
            disabled={loading}
          >
            🗑️ Delete Course
          </button>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
export { CourseList, CourseCard };