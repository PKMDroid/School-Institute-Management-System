from functools import wraps
from flask_jwt_extended import verify_jwt_in_request, get_jwt
from flask import jsonify

def require_role(*roles):
    def decorator(f):
        @wraps(f)
        def wrapper(*args, **kwargs):
            verify_jwt_in_request()
            claims = get_jwt()
            user_role = claims.get("role")
            
            if not user_role or user_role not in roles:
                return jsonify({"error": "Forbidden"}), 403
            
            return f(*args, **kwargs)
        return wrapper
    return decorator