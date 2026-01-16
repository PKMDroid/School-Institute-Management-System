from app import create_app
from app.database import db
from app.models import User, Department, Course

app = create_app("development")

with app.app_context():
    db.create_all()  # create tables only if they don't exist

    if not User.query.filter_by(username="admin123").first():
        admin = User(username="admin123", email="admin@test.com", role="Admin")
        admin.set_password("password123")
        db.session.add(admin)

    if not User.query.filter_by(username="teacher123").first():
        teacher = User(username="teacher123", email="teacher@test.com", role="Teacher")
        teacher.set_password("password123")
        db.session.add(teacher)

    if not User.query.filter_by(username="student123").first():
        student = User(username="student123", email="student@test.com", role="Student")
        student.set_password("password123")
        db.session.add(student)

    if not Department.query.filter_by(name="Engineering").first():
        eng = Department(name="Engineering")
        db.session.add(eng)
        db.session.flush()  # get ID for relationship
    else:
        eng = Department.query.filter_by(name="Engineering").first()

    if not Course.query.filter_by(title="Python Basics").first():
        python = Course(
            title="Python Basics",
            description="Intro to Python",
            department=eng
        )
        db.session.add(python)

    db.session.commit()
    print("Database seeded successfully")
