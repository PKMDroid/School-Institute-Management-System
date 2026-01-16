from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from ..models import User

bp = Blueprint("users", __name__, url_prefix="/api/users")

@bp.get("")
@jwt_required()
def list_users():
    # Example "admin-only" logic; keep it simple:
    user_id = int(get_jwt_identity())
    current = User.query.get(user_id)
    if not current or current.role != "admin":
        return jsonify({"error": "Forbidden"}), 403

    users = User.query.order_by(User.created_at.desc()).all()
    return jsonify([u.to_dict() for u in users]), 200
