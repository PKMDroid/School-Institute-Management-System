from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, get_jwt_identity

from app.models.user import User
from app.middleware.auth_middleware import require_auth
from app.database import db

bp = Blueprint("auth_routes", __name__, url_prefix="/api/auth")


@bp.post("/login")
def login():
    data = request.get_json(silent=True) or {}
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return {"error": "Missing credentials"}, 400

    # Normalize email to avoid case/space issues
    email = email.strip().lower()

    user = User.query.filter_by(email=email).first()
    if not user or not user.check_password(password):
        return {"error": "Invalid credentials"}, 401

    access_token = create_access_token(identity=user.id)

    return jsonify({
        "user": {"id": user.id, "email": user.email, "role": user.role},
        "access_token": access_token
    }), 200


@bp.get("/me")
@require_auth
def me():
    user_id = get_jwt_identity()
    user = db.session.get(User, user_id)

    if not user:
        # Token might be valid but user deleted
        return {"error": "User not found"}, 404

    return jsonify({"id": user.id, "email": user.email, "role": user.role}), 200

@bp.post("/register")
def register():
    data = request.get_json(silent=True) or {}

    email = (data.get("email") or "").strip().lower()
    password = data.get("password")
    role = (data.get("role") or "student").strip().lower()

    if not email or not password:
        return {"error": "Email and password are required"}, 400

    if role not in ("student", "teacher"):
        # Don’t allow creating admins from the public UI
        return {"error": "Invalid role"}, 400

    existing = User.query.filter_by(email=email).first()
    if existing:
        return {"error": "Email already registered"}, 409

    try:
        user = User(email=email, role=role)
        user.set_password(password)
        db.session.add(user)
        db.session.commit()
    except Exception as e:
        db.session.rollback()
        return {"error": "Registration failed"}, 500

    access_token = create_access_token(identity=user.id)

    return jsonify({
        "user": {"id": user.id, "email": user.email, "role": user.role},
        "access_token": access_token
    }), 201