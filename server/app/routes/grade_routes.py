from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app.models.enrollment import Enrollment
from app.database import db
from app.utils.decorators import require_role

bp = Blueprint("grades", __name__, url_prefix="/api/grades")

@bp.patch("/enrollments/<int:id>")
@jwt_required()
@require_role("Admin", "Teacher")
def submit_grade(id):
    enrollment = Enrollment.query.get_or_404(id)
    data = request.json
    
    if not data or "grade" not in data:
        return jsonify({"error": "Missing grade"}), 400
    
    enrollment.grade = data["grade"]
    db.session.commit()
    
    return jsonify({"message": "Grade submitted", "enrollment": enrollment.to_dict()})

@bp.get("/enrollments/<int:id>")
@jwt_required()
def get_grade(id):
    enrollment = Enrollment.query.get_or_404(id)
    return jsonify(enrollment.to_dict())