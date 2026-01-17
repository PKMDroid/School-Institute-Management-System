# School-Institute-Management-System

Institute Management System
A comprehensive web-based platform for managing educational institutions with role-based access control for administrators, teachers, and students.
 Overview
This Institute Management System streamlines the management of courses, enrollments, and academic operations. It provides distinct interfaces and permissions for three user roles: Admin, Teacher, and Student.
 Features
Admin Features

Dashboard Analytics: View institution-wide statistics including total courses, active enrollments, and pending approvals
Course Management: Create, view, and delete courses
Enrollment Oversight: Monitor all student enrollments across the institution
User Management: Oversee all users and their roles
Department Management: Organize courses by departments

Teacher Features

Course Dashboard: View and manage assigned courses
Student Enrollment Management: Approve or reject student enrollment requests
Grade Management: Assign and update student grades
Course Materials: Upload and manage course content
Student Performance Tracking: Monitor student progress and grades
 
  Student Features

Course Catalog: Browse available courses
Course Enrollment: Request enrollment in courses
My Courses: View enrolled courses and enrollment status
Grade Tracking: Check grades and academic performance
Course Materials Access: Download and view course materials

🛠️ Technology Stack
Frontend

React - UI framework
React Router - Navigation and routing
Context API - State management (Authentication)
CSS3 - Custom styling with CSS variables

Backend

Flask - Python web framework
PostgreSQL - Relational database
SQLAlchemy - ORM (Object-Relational Mapping)
JWT - JSON Web Tokens for authentication
Flask-CORS - Cross-Origin Resource Sharing

📋 Prerequisites
Before running this application, ensure you have the following installed:

Node.js (v14 or higher)
Python (v3.8 or higher)
PostgreSQL (v12 or higher)
npm or yarn

🚀 Installation & Setup
1. Clone the Repository
bashgit clone <repository-url>
cd institute-management-system
2. Backend Setup
Navigate to backend directory
bashcd backend
Create virtual environment
bashpython -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
Install dependencies
bashpip install -r requirements.txt
Configure Database
Create a PostgreSQL database and update the connection string in your configuration file.
bash# Create database
createdb institute_db
Set up environment variables
Create a .env file in the backend directory:
DATABASE_URL=postgresql://username:password@localhost/institute_db
JWT_SECRET_KEY=your-secret-key-here
FLASK_ENV=development
Run migrations and seed data
bashflask db upgrade
python seed.py  # If you have a seed file
Start the backend server
bashpython wsgi.py
# Server will run on http://localhost:5000
3. Frontend Setup
Navigate to frontend directory
bashcd ../frontend
Install dependencies
bashnpm install
Configure API endpoint
Update the API base URL in your configuration if needed (default: http://localhost:5000/api)
Start the development server
bashnpm run dev
# Application will run on http://localhost:3000
👥 User Roles & Permissions
Admin

Full system access
Can create, read, update, and delete all resources
Manages users, courses, and enrollments
Views system-wide analytics

Teacher

Can view assigned courses
Manages student enrollments for their courses
Assigns and updates grades
Uploads course materials
Cannot delete courses or manage users

Student

Can browse course catalog
Requests course enrollment
Views enrolled courses
Checks grades and materials
Cannot modify courses or other users' data

🗄️ Database Schema
Users Table

id (Primary Key)
username
email
password_hash
role (admin/teacher/student)
department_id (Foreign Key)

Courses Table

id (Primary Key)
title
description
department_id (Foreign Key)
created_at

Enrollments Table

id (Primary Key)
user_id (Foreign Key)
course_id (Foreign Key)
status (pending/approved/rejected)
grade (nullable)
enrolled_at

Departments Table

id (Primary Key)
name
description

Authentication
The system uses JWT (JSON Web Tokens) for authentication:

Users log in with username/email and password
Backend validates credentials and returns a JWT token
Token is stored in the frontend (AuthContext)
All API requests include the token in the Authorization header
Backend validates the token for protected routes


 Testing
Backend Tests
bashcd backend
pytest
Frontend Tests
bashcd frontend
npm test
Troubleshooting
Common Issues
Database Connection Error

Ensure PostgreSQL is running
Verify database credentials in .env file
Check if database exists

Port Already in Use

Backend: Change Flask port in run.py
Frontend: Set PORT=3001 in .env file

CORS Errors

Verify CORS is enabled in Flask backend
Check API endpoint URLs match in frontend

Authentication Issues

Clear browser localStorage
Verify JWT token is being sent in headers
Check token expiration settings

 Contributing

Fork the repository
Create a feature branch (git checkout -b feature/AmazingFeature)
Commit your changes (git commit -m 'Add some AmazingFeature')
Push to the branch (git push origin feature/AmazingFeature)
Open a Pull Request

 License
This project is licensed under the MIT License - see the LICENSE file for details.
Authors

Your Name - Initial work

 Acknowledgments

Thanks to all contributors
Inspired by modern educational management systems
Built with love for the education community

Support
For support, email support@yourapp.com or open an issue in the repository.

Happy Learning! 