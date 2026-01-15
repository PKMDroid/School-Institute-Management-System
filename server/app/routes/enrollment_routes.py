from flask import Blueprint, request, jsonify
from flask_jwt_extended import get_jwt_identity

from app.middleware.auth_middleware import require_roles
from app.database import db
from app.models.enrollment import Enrollment
from app.models.course import Course

bp = Blueprint("enrollment_routes", __name__, url_prefix="/api/enrollments")

ALLOWED_STATUSES = {"pending", "approved", "rejected"}


@bp.post("/")
@require_roles("student")
def create_enrollment():
    user_id = get_jwt_identity()
    data = request.get_json(silent=True) or {}
    course_id = data.get("course_id")

    if not course_id:
        return {"error": "course_id is required"}, 400

    if not Course.query.get(course_id):
        return {"error": "Course not found"}, 404

    if Enrollment.query.filter_by(user_id=user_id, course_id=course_id).first():
        return {"error": "Already enrolled"}, 400

    enrollment = Enrollment(user_id=user_id, course_id=course_id, status="pending")
    db.session.add(enrollment)
    db.session.commit()
    return jsonify(enrollment.to_dict()), 201


@bp.get("/")
@require_roles("admin")
def get_enrollments():
    status = request.args.get("status", "pending").lower().strip()
    if status not in ALLOWED_STATUSES:
        return {"error": f"Invalid status. Allowed: {sorted(ALLOWED_STATUSES)}"}, 400

    enrollments = Enrollment.query.filter_by(status=status).all()
    return jsonify([e.to_dict() for e in enrollments]), 200


@bp.patch("/<int:id>")
@require_roles("admin")
def update_enrollment(id):
    enrollment = Enrollment.query.get_or_404(id)
    data = request.get_json(silent=True) or {}
    status = (data.get("status") or "").lower().strip()

    if status not in {"approved", "rejected"}:
        return {"error": "Status must be approved or rejected"}, 400

    enrollment.status = status
    db.session.commit()
    return jsonify(enrollment.to_dict()), 200


@bp.get("/me")
@require_roles("student")
def my_enrollments():
    user_id = get_jwt_identity()
    enrollments = Enrollment.query.filter_by(user_id=user_id).all()
    return jsonify([e.to_dict() for e in enrollments]), 200


@bp.delete("/<int:id>")
@require_roles("student")
def cancel_enrollment(id):
    user_id = get_jwt_identity()
    enrollment = Enrollment.query.get_or_404(id)

    if enrollment.user_id != user_id:
        return {"error": "Forbidden"}, 403

    db.session.delete(enrollment)
    db.session.commit()
    return {"message": "Enrollment cancelled"}, 200
