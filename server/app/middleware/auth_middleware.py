from functools import wraps
from flask import g
from flask_jwt_extended import jwt_required, get_jwt_identity

from app.database import db
from app.models.user import User


def _get_current_user():
    user_id = get_jwt_identity()
    if not user_id:
        return None
    return db.session.get(User, user_id)


def require_auth(fn):
    @wraps(fn)
    @jwt_required()
    def wrapper(*args, **kwargs):
        user = _get_current_user()
        if not user:
            return {"error": "Unauthorized"}, 401

        # Attach user to request context
        g.current_user = user
        return fn(*args, **kwargs)

    return wrapper


def require_roles(*roles):
    allowed_roles = set(roles)

    def decorator(fn):
        @wraps(fn)
        @jwt_required()
        def wrapper(*args, **kwargs):
            user = _get_current_user()
            if not user:
                return {"error": "Unauthorized"}, 401

            if user.role not in allowed_roles:
                return {"error": "Forbidden"}, 403

            g.current_user = user
            return fn(*args, **kwargs)

        return wrapper

    return decorator
