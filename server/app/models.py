from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash

from .extensions import db


# -----------------------------
# School domain models
# -----------------------------
class Student(db.Model):
    __tablename__ = "students"

    id = db.Column(db.Integer, primary_key=True)
    admission_no = db.Column(db.String(50), unique=True, nullable=False)

    first_name = db.Column(db.String(80), nullable=False)
    last_name = db.Column(db.String(80), nullable=False)

    email = db.Column(db.String(120), unique=True, nullable=True)
    phone = db.Column(db.String(40), nullable=True)

    year = db.Column(db.String(20), nullable=True)   # e.g., "Form 2"
    stream = db.Column(db.String(20), nullable=True) # e.g., "East"

    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    enrollments = db.relationship("Enrollment", back_populates="student", cascade="all, delete-orphan")

    def to_dict(self):
        return {
            "id": self.id,
            "admission_no": self.admission_no,
            "first_name": self.first_name,
            "last_name": self.last_name,
            "email": self.email,
            "phone": self.phone,
            "year": self.year,
            "stream": self.stream,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }


class Teacher(db.Model):
    __tablename__ = "teachers"

    id = db.Column(db.Integer, primary_key=True)
    staff_no = db.Column(db.String(50), unique=True, nullable=False)

    first_name = db.Column(db.String(80), nullable=False)
    last_name = db.Column(db.String(80), nullable=False)

    email = db.Column(db.String(120), unique=True, nullable=True)
    phone = db.Column(db.String(40), nullable=True)

    department = db.Column(db.String(80), nullable=True)

    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    courses = db.relationship("Course", back_populates="teacher")

    def to_dict(self):
        return {
            "id": self.id,
            "staff_no": self.staff_no,
            "first_name": self.first_name,
            "last_name": self.last_name,
            "email": self.email,
            "phone": self.phone,
            "department": self.department,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }


class Course(db.Model):
    __tablename__ = "courses"

    id = db.Column(db.Integer, primary_key=True)
    code = db.Column(db.String(30), unique=True, nullable=False)
    name = db.Column(db.String(120), nullable=False)

    teacher_id = db.Column(db.Integer, db.ForeignKey("teachers.id"), nullable=True)

    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    teacher = db.relationship("Teacher", back_populates="courses")
    enrollments = db.relationship("Enrollment", back_populates="course", cascade="all, delete-orphan")

    def to_dict(self):
        return {
            "id": self.id,
            "code": self.code,
            "name": self.name,
            "teacher_id": self.teacher_id,
            "teacher": self.teacher.to_dict() if self.teacher else None,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }


class Enrollment(db.Model):
    __tablename__ = "enrollments"

    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey("students.id"), nullable=False)
    course_id = db.Column(db.Integer, db.ForeignKey("courses.id"), nullable=False)

    term = db.Column(db.String(20), nullable=True)   # e.g., "Term 1"
    year = db.Column(db.String(20), nullable=True)   # e.g., "2026"

    score = db.Column(db.Float, nullable=True)
    grade = db.Column(db.String(5), nullable=True)

    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    student = db.relationship("Student", back_populates="enrollments")
    course = db.relationship("Course", back_populates="enrollments")

    __table_args__ = (
        db.UniqueConstraint("student_id", "course_id", "term", "year", name="uq_enrollment_student_course_term_year"),
    )

    def to_dict(self):
        return {
            "id": self.id,
            "student_id": self.student_id,
            "course_id": self.course_id,
            "term": self.term,
            "year": self.year,
            "score": self.score,
            "grade": self.grade,
            "student": self.student.to_dict() if self.student else None,
            "course": self.course.to_dict() if self.course else None,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }


# -----------------------------
# Auth User (links to Student/Teacher)
# -----------------------------
class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)

    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=True)

    password_hash = db.Column(db.String(255), nullable=False)

    # roles: "admin", "teacher", "student"
    role = db.Column(db.String(20), nullable=False, default="student")

    # Link auth users to domain entities
    student_id = db.Column(db.Integer, db.ForeignKey("students.id"), nullable=True)
    teacher_id = db.Column(db.Integer, db.ForeignKey("teachers.id"), nullable=True)

    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    student = db.relationship("Student", foreign_keys=[student_id])
    teacher = db.relationship("Teacher", foreign_keys=[teacher_id])

    def set_password(self, password: str) -> None:
        self.password_hash = generate_password_hash(password)

    def check_password(self, password: str) -> bool:
        return check_password_hash(self.password_hash, password)

    def to_dict(self):
        return {
            "id": self.id,
            "username": self.username,
            "email": self.email,
            "role": self.role,
            "student_id": self.student_id,
            "teacher_id": self.teacher_id,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }
