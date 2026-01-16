from app import create_app
from app.database import db
from app.models import User, Course, Department


def seed():
    app = create_app()

    with app.app_context():
        db.drop_all()
        db.create_all()

        admin = User(
            email="admin@example.com",
            role="admin"
        )
        admin.set_password("adminpass")

        teacher = User(
            email="teacher@example.com",
            role="teacher"
        )
        teacher.set_password("teacherpass")

        student = User(
            email="student@example.com",
            role="student"
        )
        student.set_password("studentpass")

        eng = Department(name="Engineering")

        python_course = Course(
            title="Python Basics",
            description="Intro to Python",
            department=eng,
        )

        db.session.add_all([
            admin,
            teacher,
            student,
            eng,
            python_course
        ])
        db.session.commit()

        print("Database seeded successfully")


if __name__ == "__main__":
    seed()
