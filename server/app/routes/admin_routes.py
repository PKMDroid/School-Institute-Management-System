from flask import Blueprint, request, jsonify
from app.database import db
from app.middleware.auth_middleware import require_roles
from app.models import User, Enrollment, Course

bp = Blueprint("admin_routes", __name__, url_prefix="/api/admin")


@bp.get("/users")
@require_roles("admin")
def list_users():
    users = User.query.order_by(User.id.asc()).all()
    return jsonify([u.to_dict() for u in users]), 200


@bp.get("/enrollments")
@require_roles("admin")
def list_enrollments():
    status = request.args.get("status")  # optional: pending/approved/rejected
    q = Enrollment.query
    if status:
        q = q.filter(Enrollment.status == status)

    enrollments = q.order_by(Enrollment.id.desc()).all()

    # enrich response a bit
    out = []
    for e in enrollments:
        out.append({
            **e.to_dict(),
            "user": e.user.to_dict() if e.user else None,
            "course": e.course.to_dict() if e.course else None,
        })

    return jsonify(out), 200


@bp.patch("/enrollments/<int:enrollment_id>")
@require_roles("admin")
def update_enrollment_status(enrollment_id):
    data = request.get_json(silent=True) or {}
    status = (data.get("status") or "").lower()

    if status not in ("approved", "rejected", "pending"):
        return {"error": "Invalid status"}, 400

    enrollment = db.session.get(Enrollment, enrollment_id)
    if not enrollment:
        return {"error": "Enrollment not found"}, 404

    enrollment.status = status
    db.session.commit()

    return jsonify(enrollment.to_dict()), 200
