# School Institute Management System (SIMS)

A full-stack **School Institute Management System** built with **Flask** and **React**, featuring **JWT authentication**, **role-based access control**, and core school management functionality including **students, teachers, classes, grades, and transcripts**.

This project demonstrates clean backend architecture, secure authentication, and a modern frontend UI suitable for academic or portfolio use.

---

## Features

### Authentication & Authorization
- JWT-based authentication
- Role-based access control:
  - **Admin**
  - **Teacher**
  - **Student**
- Protected frontend routes
- Secure login & registration

### Core School Management
- Students management (CRUD)
- Teachers management (CRUD)
- Classes / Courses management
- Student enrollment & grading
- Transcript generation (grouped by year & term)

### Dashboards
- Admin dashboard
- Teacher dashboard
- Student dashboard

### UI / UX
- Modern dark UI (custom CSS)
- Responsive layout
- Clean navigation shell
- Error handling & loading states

---

## Tech Stack

### Backend
- Python
- Flask
- Flask-SQLAlchemy
- Flask-Migrate
- Flask-JWT-Extended
- Flask-CORS
- SQLite (development)

### Frontend
- React (Create React App)
- React Router v6
- Context API (AuthContext)
- Custom CSS (no UI framework)

---

##  Project Structure


---

##  Setup Instructions

### 1️Backend Setup

```bash
cd server
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

## Create environment variables:
cp .env.example .env

## Initialize database:

export FLASK_APP=wsgi:app
flask db init
flask db migrate -m "initial"
flask db upgrade

## Seed sample data:

python3 -m seeds.seed


## Run the backend:

python3 wsgi.py


Backend runs on:

http://localhost:5001

2️⃣ Frontend Setup
cd client
npm install
cp .env.example .env
npm start


Frontend runs on:

http://localhost:3000

🔑 Seeded Login Accounts
Role	Username	Password
Admin	admin	admin1234
Teacher	teacher	teacher1234
Student	student	student1234


##Application Routes
Public

/

/login

/register

Protected

/admin

/teacher

/student

/students

/teachers

/classes

/grades

/transcripts

/profile

/settings


## API Overview
Auth

POST /api/auth/register

POST /api/auth/login

GET /api/auth/me

School

GET /api/students

POST /api/students

GET /api/teachers

POST /api/teachers

GET /api/courses

POST /api/courses

GET /api/enrollments

POST /api/enrollments

GET /api/students/<id>/transcript

🛡️ Access Control Rules
Role	Permissions
Admin	Full access (CRUD everything)
Teacher	View entities, record grades
Student	View profile & dashboard


## Notes

Designed for development and learning purposes

SQLite is used for simplicity (can be swapped for PostgreSQL)

Frontend and backend are cleanly separated

Code follows modular, scalable patterns


## Future Improvements

Student self-view transcript

Attendance tracking

Class timetables

File uploads (reports, IDs)

Deployment (Docker / Railway / Render)

Author

Michael Ogato Backend Dev
Prince Kibali Backend Dev
Roy Henry Frontend Dev
Dorcas Chepkoech Front Dev