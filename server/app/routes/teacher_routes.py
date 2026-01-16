from flask import Blueprint, request, jsonify
from app.database import db
from app.middleware.auth_middleware import require_roles
from app.models import Course, Enrollment

bp = Blueprint("teacher_routes", __name__, url_prefix="/api/teacher")


@bp.get("/courses")
@require_roles("teacher")
def list_courses():
    courses = Course.query.order_by(Course.id.asc()).all()
    return jsonify([c.to_dict() for c in courses]), 200


@bp.get("/courses/<int:course_id>/enrollments")
@require_roles("teacher")
def course_enrollments(course_id):
    enrollments = Enrollment.query.filter_by(course_id=course_id).all()
    out = []
    for e in enrollments:
        out.append({
            **e.to_dict(),
            "user": e.user.to_dict() if e.user else None,
        })
    return jsonify(out), 200


@bp.patch("/enrollments/<int:enrollment_id>/grade")
@require_roles("teacher")
def grade_enrollment(enrollment_id):
    data = request.get_json(silent=True) or {}
    grade = data.get("grade")

    enrollment = db.session.get(Enrollment, enrollment_id)
    if not enrollment:
        return {"error": "Enrollment not found"}, 404

    enrollment.grade = grade
    db.session.commit()

    return jsonify(enrollment.to_dict()), 200
