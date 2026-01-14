from flask import Blueprint, request, jsonify
from flask_jwt_extended import get_jwt_identity

from app.middleware.auth_middleware import require_roles
from app.database import db
from app.models.enrollment import Enrollment

bp = Blueprint("grade_routes", __name__, url_prefix="/api/grades")


@bp.patch("/<int:enrollment_id>")
@require_roles("teacher")
def assign_grade(enrollment_id):
    enrollment = Enrollment.query.get_or_404(enrollment_id)
    data = request.get_json(silent=True) or {}
    grade = data.get("grade")

    if grade is None:
        return {"error": "grade is required"}, 400

    if enrollment.status != "approved":
        return {"error": "Enrollment not approved"}, 400

    enrollment.grade = grade
    db.session.commit()
    return jsonify(enrollment.to_dict()), 200


@bp.get("/me")
@require_roles("student")
def my_grades():
    user_id = get_jwt_identity()
    enrollments = Enrollment.query.filter_by(user_id=user_id, status="approved").all()

    return jsonify([
        {"enrollment_id": e.id, "course_id": e.course_id, "grade": e.grade}
        for e in enrollments
    ]), 200
