from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token

from app.models.user import User
from app.middleware.auth_middleware import require_auth
from app.database import db

bp = Blueprint("auth_routes", __name__, url_prefix="/api/auth")


@bp.post("/login")
def login():
    data = request.get_json(silent=True) or {}
    username = data.get("username")
    password = data.get("password")

    if not username or not password:
        return {"error": "Missing credentials"}, 400

    user = User.query.filter_by(username=username).first()
    if not user or not user.check_password(password):
        return {"error": "Invalid credentials"}, 401

    access_token = create_access_token(identity=user.id)
    return jsonify({
        "user": {"id": user.id, "username": user.username, "role": user.role},
        "access_token": access_token
    }), 200


@bp.get("/me")
@require_auth
def me():
    # Since require_auth guarantees a valid user exists, we can re-fetch safely.
    # (If you want to avoid re-querying, we can store user on flask.g inside middleware.)
    from flask_jwt_extended import get_jwt_identity
    user_id = get_jwt_identity()
    user = db.session.get(User, user_id)

    return jsonify({"id": user.id, "username": user.username, "role": user.role}), 200
