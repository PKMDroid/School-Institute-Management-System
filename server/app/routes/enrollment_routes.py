from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app.models.enrollment import Enrollment
from app.database import db
from app.utils.decorators import require_role
from app.utils.jwt_utils import get_current_user_id

bp = Blueprint("enrollments", __name__, url_prefix="/api/enrollments")

@bp.post("")
@jwt_required()
@require_role("Student")
def create_enrollment():
    data = request.json
    user_id = get_current_user_id()
    
    if not data or "course_id" not in data:
        return jsonify({"error": "Missing course_id"}), 400
    
    existing = Enrollment.query.filter_by(
        user_id=user_id,
        course_id=data["course_id"]
    ).first()
    
    if existing:
        return jsonify({"error": "Already enrolled"}), 400
    
    enrollment = Enrollment(user_id=user_id, course_id=data["course_id"])
    db.session.add(enrollment)
    db.session.commit()
    
    return jsonify({"message": "Enrollment created", "enrollment": enrollment.to_dict()}), 201

@bp.get("")
@jwt_required()
def get_enrollments():
    user_id = get_current_user_id()
    enrollments = Enrollment.query.filter_by(user_id=user_id).all()
    return jsonify([e.to_dict() for e in enrollments])

@bp.patch("/<int:id>/approve")
@jwt_required()
@require_role("Admin", "Teacher")
def approve_enrollment(id):
    enrollment = Enrollment.query.get_or_404(id)
    enrollment.status = "approved"
    db.session.commit()
    return jsonify({"message": "Enrollment approved", "enrollment": enrollment.to_dict()})