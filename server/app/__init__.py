from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from config import config
from app.database import init_db


def create_app(config_name="default"):
    app = Flask(__name__)
    app.config.from_object(config[config_name])

    # React dev server
    CORS(app, supports_credentials=True, origins=["http://localhost:3000"])

    # Extensions
    init_db(app)
    JWTManager(app)

    # Blueprints
    from app.routes import (
        auth_routes,
        course_routes,
        enrollment_routes,
        grade_routes,
        admin_routes,
        teacher_routes,
        student_routes,
    )

    app.register_blueprint(auth_routes.bp)
    app.register_blueprint(course_routes.bp)
    app.register_blueprint(enrollment_routes.bp)
    app.register_blueprint(grade_routes.bp)

    app.register_blueprint(admin_routes.bp)
    app.register_blueprint(teacher_routes.bp)
    app.register_blueprint(student_routes.bp)

    # Error handlers
    from app.middleware.error_handler import register_error_handlers
    register_error_handlers(app)

    return app
