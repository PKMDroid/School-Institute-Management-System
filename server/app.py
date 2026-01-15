from flask import request, jsonify, session
from functools import wraps
from config import create_app, db
from models import User, Course, Enrollment

app = create_app()

def login_required(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        if "user_id" not in session:
            return {"error": "Unauthorized"}, 401
        return f(*args, **kwargs)
    return wrapper

def role_required(*roles):
    def decorator(f):
        @wraps(f)
        def wrapper(*args, **kwargs):
            user = User.query.get(session.get("user_id"))
            if not user or user.role not in roles:
                return {"error": "Forbidden"}, 403
            return f(*args, **kwargs)
        return wrapper
    return decorator

@app.post("/login")
def login():
    data = request.json
    if not data or "username" not in data or "password" not in data:
        return {"error": "Missing credentials"}, 400
    
    user = User.query.filter_by(username=data["username"]).first()
    if user and user.check_password(data["password"]):
        session["user_id"] = user.id
        return {"message": "Logged in", "role": user.role}
    
    return {"error": "Invalid credentials"}, 401

@app.post("/logout")
@login_required
def logout():
    session.clear()
    return {"message": "Logged out"}

@app.post("/courses")
@login_required
@role_required("admin")
def create_course():
    data = request.json
    if not data or "title" not in data or "department_id" not in data:
        return {"error": "Missing required fields"}, 400
    
    course = Course(**data)
    db.session.add(course)
    db.session.commit()
    return {"message": "Course created", "id": course.id}, 201

@app.get("/courses")
@login_required
def get_courses():
    courses = Course.query.all()
    return jsonify([
        {
            "id": c.id,
            "title": c.title,
            "description": c.description,
            "department_id": c.department_id
        }
        for c in courses
    ])

@app.patch("/courses/<int:id>")
@login_required
@role_required("admin", "teacher")
def update_course(id):
    course = Course.query.get_or_404(id)
    data = request.json
    
    if not data:
        return {"error": "No data provided"}, 400
    
    for key, value in data.items():
        if hasattr(course, key):
            setattr(course, key, value)
    
    db.session.commit()
    return {"message": "Course updated"}

@app.delete("/courses/<int:id>")
@login_required
@role_required("admin")
def delete_course(id):
    course = Course.query.get_or_404(id)
    db.session.delete(course)
    db.session.commit()
    return {"message": "Course deleted"}

#Enrollments

#Student enrolls

@app.post("/enrollments")
@login_required
@role_required("student")
def create_enrollment():
    user_id = session["user_id"]
    data = request.json or {}
    course_id = data.get("course_id")

    if not course_id:
        return {"error": "course_id is required"}, 400

    if Enrollment.query.filter_by(user_id=user_id, course_id=course_id).first():
        return {"error": "Already enrolled"}, 400

    enrollment = Enrollment(user_id=user_id, course_id=course_id, status="pending")
    db.session.add(enrollment)
    db.session.commit()

    return {
        "id": enrollment.id,
        "user_id": enrollment.user_id,
        "course_id": enrollment.course_id,
        "status": enrollment.status
    }, 201

#Admin views pending enrollments

@app.get("/enrollments")
@login_required
@role_required("admin")
def get_pending_enrollments():
    enrollments = Enrollment.query.filter_by(status="pending").all()
    return jsonify([
        {
            "id": e.id,
            "student_id": e.user_id,
            "course_id": e.course_id,
            "status": e.status
        } for e in enrollments
    ])

#Admin approves/rejects enrollment

@app.patch("/enrollments/<int:id>")
@login_required
@role_required("admin")
def update_enrollment(id):
    enrollment = Enrollment.query.get_or_404(id)
    status = request.json.get("status")

    if status not in ("approved", "rejected"):
        return {"error": "Status must be approved or rejected"}, 400

    enrollment.status = status
    db.session.commit()
    return {"message": "Enrollment updated", "status": status}

#Student views their enrollments

@app.get("/enrollments/me")
@login_required
@role_required("student")
def my_enrollments():
    user_id = session["user_id"]
    enrollments = Enrollment.query.filter_by(user_id=user_id).all()

    return jsonify([
        {
            "id": e.id,
            "course_id": e.course_id,
            "status": e.status,
            "grade": e.grade
        } for e in enrollments
    ])

#Student cancels enrollments

@app.delete("/enrollments/<int:id>")
@login_required
@role_required("student")
def cancel_enrollment(id):
    enrollment = Enrollment.query.get_or_404(id)
    if enrollment.user_id != session["user_id"]:
        return {"error": "Forbidden"}, 403

    db.session.delete(enrollment)
    db.session.commit()
    return {"message": "Enrollment cancelled"}

if __name__ == "__main__":
    app.run(debug=True)