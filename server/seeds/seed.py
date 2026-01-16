from app import create_app
from app.extensions import db
from app.models import User, Student, Teacher, Course, Enrollment

def run():
    app = create_app()

    with app.app_context():
        db.create_all()

        # Domain data
        t1 = Teacher.query.filter_by(staff_no="T001").first()
        t2 = Teacher.query.filter_by(staff_no="T002").first()
        if not t1:
            t1 = Teacher(staff_no="T001", first_name="Alice", last_name="Wanjiku", department="Languages")
            db.session.add(t1)
        if not t2:
            t2 = Teacher(staff_no="T002", first_name="Brian", last_name="Odhiambo", department="Sciences")
            db.session.add(t2)
        db.session.commit()

        s1 = Student.query.filter_by(admission_no="ADM001").first()
        s2 = Student.query.filter_by(admission_no="ADM002").first()
        if not s1:
            s1 = Student(admission_no="ADM001", first_name="Kevin", last_name="Otieno", year="Form 2", stream="East")
            db.session.add(s1)
        if not s2:
            s2 = Student(admission_no="ADM002", first_name="Mercy", last_name="Achieng", year="Form 2", stream="West")
            db.session.add(s2)
        db.session.commit()

        eng = Course.query.filter_by(code="ENG101").first()
        bio = Course.query.filter_by(code="BIO101").first()
        if not eng:
            eng = Course(code="ENG101", name="English", teacher_id=t1.id)
            db.session.add(eng)
        if not bio:
            bio = Course(code="BIO101", name="Biology", teacher_id=t2.id)
            db.session.add(bio)
        db.session.commit()

        # Auth users (linked)
        admin = User.query.filter_by(username="admin").first()
        if not admin:
            admin = User(username="admin", email="admin@example.com", role="admin")
            admin.set_password("admin1234")
            db.session.add(admin)

        teacher_user = User.query.filter_by(username="teacher").first()
        if not teacher_user:
            teacher_user = User(username="teacher", email="teacher@example.com", role="teacher", teacher_id=t1.id)
            teacher_user.set_password("teacher1234")
            db.session.add(teacher_user)
        else:
            # ensure link
            teacher_user.role = "teacher"
            teacher_user.teacher_id = t1.id

        student_user = User.query.filter_by(username="student").first()
        if not student_user:
            student_user = User(username="student", email="student@example.com", role="student", student_id=s1.id)
            student_user.set_password("student1234")
            db.session.add(student_user)
        else:
            # ensure link
            student_user.role = "student"
            student_user.student_id = s1.id

        db.session.commit()

        # Enrollments / Grades
        if Enrollment.query.count() == 0:
            db.session.add_all([
                Enrollment(student_id=s1.id, course_id=eng.id, year="2026", term="Term 1", score=78, grade="B+"),
                Enrollment(student_id=s1.id, course_id=bio.id, year="2026", term="Term 1", score=84, grade="A-"),
                Enrollment(student_id=s2.id, course_id=eng.id, year="2026", term="Term 1", score=66, grade="B-"),
            ])
            db.session.commit()

        print("Seed complete: linked auth users + sample school data created.")

if __name__ == "__main__":
    run()
