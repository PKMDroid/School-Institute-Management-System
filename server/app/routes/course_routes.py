from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt
from app.models.course import Course
from app.database import db
from app.utils.decorators import require_role

bp = Blueprint("courses", __name__, url_prefix="/api/courses")

@bp.post("")
@jwt_required()
@require_role("Admin")
def create_course():
    data = request.json
    if not data or "title" not in data or "department_id" not in data:
        return jsonify({"error": "Missing required fields"}), 400
    
    course = Course(**data)
    db.session.add(course)
    db.session.commit()
    
    return jsonify({"message": "Course created", "course": course.to_dict()}), 201

@bp.get("")
@jwt_required()
def get_courses():
    try:
        print("=== GET COURSES DEBUG ===")
        claims = get_jwt()
        print(f"JWT Claims: {claims}")
        
        courses = Course.query.all()
        print(f"Found {len(courses)} courses")
        
        result = [course.to_dict() for course in courses]
        print(f"Returning {len(result)} courses")
        return jsonify(result)
    except Exception as e:
        print(f"ERROR in get_courses: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

@bp.get("/<int:id>")
@jwt_required()
def get_course(id):
    course = Course.query.get_or_404(id)
    return jsonify(course.to_dict())

@bp.patch("/<int:id>")
@jwt_required()
@require_role("Admin", "Teacher")
def update_course(id):
    course = Course.query.get_or_404(id)
    data = request.json
    
    if not data:
        return jsonify({"error": "No data provided"}), 400
    
    for key, value in data.items():
        if hasattr(course, key):
            setattr(course, key, value)
    
    db.session.commit()
    return jsonify({"message": "Course updated", "course": course.to_dict()})

@bp.delete("/<int:id>")
@jwt_required()
@require_role("Admin")
def delete_course(id):
    course = Course.query.get_or_404(id)
    db.session.delete(course)
    db.session.commit()
    return jsonify({"message": "Course deleted"})