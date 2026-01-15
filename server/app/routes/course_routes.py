from flask import Blueprint, request, jsonify

from app.middleware.auth_middleware import require_auth, require_roles
from app.database import db
from app.models.course import Course

bp = Blueprint("course_routes", __name__, url_prefix="/api/courses")


@bp.get("/")
@require_auth
def get_courses():
    courses = Course.query.all()
    return jsonify([c.to_dict() for c in courses]), 200


@bp.post("/")
@require_roles("admin")
def create_course():
    data = request.get_json(silent=True) or {}
    if "title" not in data or "department_id" not in data:
        return {"error": "Missing required fields"}, 400

    course = Course(
        title=data["title"],
        description=data.get("description"),
        department_id=data["department_id"],
    )
    db.session.add(course)
    db.session.commit()
    return jsonify(course.to_dict()), 201


@bp.patch("/<int:id>")
@require_roles("admin", "teacher")
def update_course(id):
    course = Course.query.get_or_404(id)
    data = request.get_json(silent=True) or {}
    if not data:
        return {"error": "No data provided"}, 400

    # Whitelist fields to avoid accidental/malicious mass-assignment.
    allowed_fields = {"title", "description", "department_id"}
    updates = {k: v for k, v in data.items() if k in allowed_fields}

    if not updates:
        return {"error": "No updatable fields provided"}, 400

    for key, value in updates.items():
        setattr(course, key, value)

    db.session.commit()
    return jsonify(course.to_dict()), 200


@bp.delete("/<int:id>")
@require_roles("admin")
def delete_course(id):
    course = Course.query.get_or_404(id)
    db.session.delete(course)
    db.session.commit()
    return {"message": "Course deleted"}, 200
