from flask import Blueprint, request, jsonify
from flask_jwt_extended import get_jwt_identity

from app.database import db
from app.middleware.auth_middleware import require_roles
from app.models import Course, Enrollment

bp = Blueprint("student_routes", __name__, url_prefix="/api/student")


@bp.get("/courses")
@require_roles("student")
def list_courses():
    courses = Course.query.order_by(Course.id.asc()).all()
    return jsonify([c.to_dict() for c in courses]), 200


@bp.post("/enrollments")
@require_roles("student")
def request_enrollment():
    data = request.get_json(silent=True) or {}
    course_id = data.get("course_id")

    if not course_id:
        return {"error": "course_id is required"}, 400

    user_id = get_jwt_identity()

    existing = Enrollment.query.filter_by(user_id=user_id, course_id=course_id).first()
    if existing:
        return {"error": "Already enrolled/requested"}, 409

    enrollment = Enrollment(user_id=user_id, course_id=course_id, status="pending")
    db.session.add(enrollment)
    db.session.commit()

    return jsonify(enrollment.to_dict()), 201


@bp.get("/enrollments")
@require_roles("student")
def my_enrollments():
    user_id = get_jwt_identity()
    enrollments = (
        Enrollment.query.filter_by(user_id=user_id)
        .order_by(Enrollment.id.desc())
        .all()
    )

    out = []
    for e in enrollments:
        out.append({
            **e.to_dict(),
            "course": e.course.to_dict() if e.course else None,
        })

    return jsonify(out), 200
