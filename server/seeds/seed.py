from app import create_app
from app.extensions import db
from app.models import User, Student, Teacher, Course, Enrollment

def run():
    app = create_app()

    with app.app_context():
        db.create_all()

        # --- Auth users ---
        if not User.query.filter_by(username="admin").first():
            admin = User(username="admin", email="admin@example.com", role="admin")
            admin.set_password("admin1234")
            db.session.add(admin)

        if not User.query.filter_by(username="teacher").first():
            teacher_u = User(username="teacher", email="teacher@example.com", role="teacher")
            teacher_u.set_password("teacher1234")
            db.session.add(teacher_u)

        if not User.query.filter_by(username="student").first():
            student_u = User(username="student", email="student@example.com", role="student")
            student_u.set_password("student1234")
            db.session.add(student_u)

        db.session.commit()

        # --- Teachers ---
        if Teacher.query.count() == 0:
            t1 = Teacher(staff_no="T001", first_name="Alice", last_name="Wanjiku", department="Languages")
            t2 = Teacher(staff_no="T002", first_name="Brian", last_name="Odhiambo", department="Sciences")
            db.session.add_all([t1, t2])
            db.session.commit()

        # --- Students ---
        if Student.query.count() == 0:
            s1 = Student(admission_no="ADM001", first_name="Kevin", last_name="Otieno", year="Form 2", stream="East")
            s2 = Student(admission_no="ADM002", first_name="Mercy", last_name="Achieng", year="Form 2", stream="West")
            db.session.add_all([s1, s2])
            db.session.commit()

        # --- Courses ---
        if Course.query.count() == 0:
            t1 = Teacher.query.filter_by(staff_no="T001").first()
            t2 = Teacher.query.filter_by(staff_no="T002").first()

            c1 = Course(code="ENG101", name="English", teacher_id=t1.id if t1 else None)
            c2 = Course(code="BIO101", name="Biology", teacher_id=t2.id if t2 else None)
            db.session.add_all([c1, c2])
            db.session.commit()

        # --- Enrollments / Grades ---
        if Enrollment.query.count() == 0:
            s1 = Student.query.filter_by(admission_no="ADM001").first()
            s2 = Student.query.filter_by(admission_no="ADM002").first()
            eng = Course.query.filter_by(code="ENG101").first()
            bio = Course.query.filter_by(code="BIO101").first()

            db.session.add_all([
                Enrollment(student_id=s1.id, course_id=eng.id, year="2026", term="Term 1", score=78, grade="B+"),
                Enrollment(student_id=s1.id, course_id=bio.id, year="2026", term="Term 1", score=84, grade="A-"),
                Enrollment(student_id=s2.id, course_id=eng.id, year="2026", term="Term 1", score=66, grade="B-"),
            ])
            db.session.commit()

        print("Seed complete: auth users + sample school data created.")

if __name__ == "__main__":
    run()
