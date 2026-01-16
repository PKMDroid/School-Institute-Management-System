from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from config import config
from app.database import init_db

def create_app(config_name="default"):
    app = Flask(__name__)
    app.config.from_object(config[config_name])

    # Enable CORS (React frontend)
    CORS(
        app,
        supports_credentials=True,
        origins=["http://localhost:3000"]
    )

    # Init extensions
    init_db(app)
    JWTManager(app)

    # Health check / root route
    @app.route("/")
    def index():
        return {
            "status": "ok",
            "message": "School Institute Management API is running"
        }

    # Register blueprints
    from app.routes import (
        auth_routes,
        course_routes,
        enrollment_routes,
        grade_routes
    )

    app.register_blueprint(auth_routes.bp)
    app.register_blueprint(course_routes.bp)
    app.register_blueprint(enrollment_routes.bp)
    app.register_blueprint(grade_routes.bp)

    # Error handlers
    from app.middleware.error_handler import register_error_handlers
    register_error_handlers(app)

    return app
