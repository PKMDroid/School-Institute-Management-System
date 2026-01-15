from sqlalchemy.orm import validates
from sqlalchemy import CheckConstraint
from config import db, bcrypt

class User(db.Model):
    __tablename__ = "users"
    
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(20), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), nullable=False)
    
    enrollments = db.relationship("Enrollment", back_populates="user", cascade="all, delete")
    
    def set_password(self, password):
        self.password_hash = bcrypt.generate_password_hash(password).decode("utf-8")
    
    def check_password(self, password):
        return bcrypt.check_password_hash(self.password_hash, password)
    
    @validates("username")
    def validate_username(self, key, username):
        if not (5 <= len(username) <= 20):
            raise ValueError("Username must be 5-20 characters")
        return username
    
    @validates("role")
    def validate_role(self, key, role):
       if role not in ("admin", "teacher", "student"):
        raise ValueError("Role must be admin, teacher, or student")
       return role


class Department(db.Model):
    __tablename__ = "departments"
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), unique=True, nullable=False)
    
    courses = db.relationship("Course", back_populates="department", cascade="all, delete")

class Course(db.Model):
    __tablename__ = "courses"
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100), nullable=False)
    description = db.Column(db.String(255))
    department_id = db.Column(db.Integer, db.ForeignKey("departments.id"), nullable=False)
    
    department = db.relationship("Department", back_populates="courses")
    lessons = db.relationship("Lesson", back_populates="course", cascade="all, delete")
    enrollments = db.relationship("Enrollment", back_populates="course", cascade="all, delete")

class Lesson(db.Model):
    __tablename__ = "lessons"
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100), nullable=False)
    content = db.Column(db.Text, nullable=False)
    course_id = db.Column(db.Integer, db.ForeignKey("courses.id"), nullable=False)
    
    course = db.relationship("Course", back_populates="lessons")

class Enrollment(db.Model):
    __tablename__ = "enrollments"
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    course_id = db.Column(db.Integer, db.ForeignKey("courses.id"), nullable=False)
    grade = db.Column(db.Integer)
    status = db.Column(db.String(20), default="pending")
    is_active = db.Column(db.Boolean, default=True)
    
    user = db.relationship("User", back_populates="enrollments")
    course = db.relationship("Course", back_populates="enrollments")
    
    __table_args__ = (
        CheckConstraint("grade >= 0 AND grade <= 100", name="grade_range"),
    )
    
    @validates("grade")
    def validate_grade(self, key, grade):
        if grade is not None and not (0 <= grade <= 100):
            raise ValueError("Grade must be between 0 and 100")
        return grade