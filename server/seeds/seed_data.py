from app import create_app
from app.database import db
from app.models import User, Department, Course

app = create_app("development")

with app.app_context():
    db.drop_all()
    db.create_all()
    
    admin = User(username="admin123", email="admin@test.com", role="Admin")
    admin.set_password("password123")
    
    teacher = User(username="teacher123", email="teacher@test.com", role="Teacher")
    teacher.set_password("password123")
    
    student = User(username="student123", email="student@test.com", role="Student")
    student.set_password("password123")
    
    eng = Department(name="Engineering")
    
    python = Course(
        title="Python Basics",
        description="Intro to Python",
        department=eng
    )
    
    db.session.add_all([admin, teacher, student, eng, python])
    db.session.commit()
    
    print("Database seeded successfully")
