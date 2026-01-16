from flask import jsonify
from werkzeug.exceptions import HTTPException

from flask_jwt_extended.exceptions import (
    NoAuthorizationError,
    CSRFError,
    FreshTokenRequired,
    RevokedTokenError,
    UserClaimsVerificationError,
    WrongTokenError,
)
from jwt import ExpiredSignatureError, InvalidTokenError


def register_error_handlers(app):
    """
    Register centralized JSON error handlers.
    """

    # ---- JWT / Auth errors ----

    @app.errorhandler(NoAuthorizationError)
    def handle_no_authorization(e):
        return jsonify({
            "error": "Unauthorized",
            "message": str(e)
        }), 401

    @app.errorhandler(ExpiredSignatureError)
    def handle_expired_signature(_e):
        return jsonify({
            "error": "Unauthorized",
            "message": "Token has expired"
        }), 401

    @app.errorhandler(InvalidTokenError)
    def handle_invalid_token(_e):
        return jsonify({
            "error": "Unauthorized",
            "message": "Invalid token"
        }), 401

    @app.errorhandler(WrongTokenError)
    def handle_wrong_token(e):
        return jsonify({
            "error": "Unauthorized",
            "message": str(e)
        }), 401

    @app.errorhandler(RevokedTokenError)
    def handle_revoked_token(_e):
        return jsonify({
            "error": "Unauthorized",
            "message": "Token has been revoked"
        }), 401

    @app.errorhandler(FreshTokenRequired)
    def handle_fresh_token_required(_e):
        return jsonify({
            "error": "Unauthorized",
            "message": "Fresh token required"
        }), 401

    @app.errorhandler(UserClaimsVerificationError)
    def handle_claims_verification_error(_e):
        return jsonify({
            "error": "Forbidden",
            "message": "Insufficient permissions"
        }), 403

    @app.errorhandler(CSRFError)
    def handle_csrf_error(e):
        return jsonify({
            "error": "Unauthorized",
            "message": str(e)
        }), 401

    # ---- HTTP errors (404, 400, 405, etc.) ----

    @app.errorhandler(HTTPException)
    def handle_http_exception(e):
        return jsonify({
            "error": e.name,
            "message": e.description
        }), e.code

    # ---- Catch-all ----

    @app.errorhandler(Exception)
    def handle_exception(_e):
        return jsonify({
            "error": "Internal Server Error",
            "message": "An unexpected error occurred"
        }), 500
