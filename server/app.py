from flask import request, jsonify, session
from functools import wraps
from config import create_app, db
from models import User, Course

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

if __name__ == "__main__":
    app.run(debug=True)