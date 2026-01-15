from flask_jwt_extended import create_access_token, get_jwt_identity
from datetime import timedelta

def generate_token(user_id, role):
    additional_claims = {"role": role}
    return create_access_token(
        identity=user_id,
        additional_claims=additional_claims,
        expires_delta=timedelta(hours=1)
    )

def get_current_user_id():
    return get_jwt_identity()