from config import create_app, db
from models import User, Department, Course

app = create_app()

with app.app_context():
    db.drop_all()
    db.create_all()
    
    admin = User(username="admin123", role="Admin")
    admin.set_password("adminpass")
    
    teacher = User(username="teacher123", role="Teacher")
    teacher.set_password("teacherpass")
    
    student = User(username="student123", role="Student")
    student.set_password("studentpass")
    
    eng = Department(name="Engineering")
    
    python = Course(
        title="Python Basics",
        description="Intro to Python",
        department=eng
    )
    
    db.session.add_all([admin, teacher, student, eng, python])
    db.session.commit()
    
    print("Database seeded successfully")