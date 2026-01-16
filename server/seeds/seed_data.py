import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

def seed_database():
    # IMPORTS INSIDE THE FUNCTION
    from app import create_app
    from app.database import db
    from app.models import User, Course, Department, Enrollment
    
    app = create_app('development')
    
    with app.app_context():
        print("Clearing existing data...")
        db.drop_all()
        db.create_all()
        
        print("Creating users...")
        admin = User(username='admin', email='admin@test.com', role='Admin')
        admin.set_password('password123')
        
        teacher1 = User(username='teacher_john', email='teacher@test.com', role='Teacher')
        teacher1.set_password('password123')
        
        teacher2 = User(username='teacher_jane', email='jane@test.com', role='Teacher')
        teacher2.set_password('password123')
        
        student1 = User(username='student_alice', email='student@test.com', role='Student')
        student1.set_password('password123')
        
        student2 = User(username='student_bob', email='bob@test.com', role='Student')
        student2.set_password('password123')
        
        student3 = User(username='student_carol', email='carol@test.com', role='Student')
        student3.set_password('password123')
        
        db.session.add_all([admin, teacher1, teacher2, student1, student2, student3])
        db.session.commit()
        
        print("Creating departments...")
        dept1 = Department(name='Computer Science')
        dept2 = Department(name='Data Science')
        db.session.add_all([dept1, dept2])
        db.session.commit()
        
        print("Creating courses...")
        courses = [
            Course(title='Introduction to Python', description='Learn Python from scratch', department_id=dept1.id),
            Course(title='Web Development with React', description='Build modern web apps', department_id=dept1.id),
            Course(title='Database Design & SQL', description='Master databases', department_id=dept1.id),
            Course(title='Data Structures & Algorithms', description='Essential CS concepts', department_id=dept1.id),
            Course(title='Machine Learning Fundamentals', description='Intro to ML', department_id=dept2.id),
            Course(title='DevOps & Cloud Computing', description='Learn Docker & K8s', department_id=dept1.id),
            Course(title='Mobile App Development', description='Build mobile apps', department_id=dept1.id),
        ]
        
        db.session.add_all(courses)
        db.session.commit()
        
        print("Creating enrollments...")
        enrollments = [
            Enrollment(user_id=student1.id, course_id=courses[0].id, status='approved', grade=85),
            Enrollment(user_id=student1.id, course_id=courses[1].id, status='approved', grade=92),
            Enrollment(user_id=student1.id, course_id=courses[2].id, status='pending'),
            Enrollment(user_id=student2.id, course_id=courses[0].id, status='approved', grade=78),
            Enrollment(user_id=student2.id, course_id=courses[3].id, status='approved', grade=88),
            Enrollment(user_id=student3.id, course_id=courses[1].id, status='approved', grade=95),
            Enrollment(user_id=student3.id, course_id=courses[4].id, status='pending'),
        ]
        
        db.session.add_all(enrollments)
        db.session.commit()
        
        print("\n Database seeded successfully!")
        print(f"\n Summary:")
        print(f"  - Users: {User.query.count()}")
        print(f"  - Courses: {Course.query.count()}")
        print(f"  - Enrollments: {Enrollment.query.count()}")
        print(f"\n Test Accounts:")
        print("  Admin: admin@test.com / password123")
        print("  Teacher: teacher@test.com / password123")
        print("  Student: student@test.com / password123")

if __name__ == '__main__':
    seed_database()