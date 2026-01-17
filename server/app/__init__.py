from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from config import config
from app.database import db, migrate, bcrypt

def create_app(config_name="default"):
    app = Flask(__name__)
    app.config.from_object(config[config_name])
    
    CORS(app, supports_credentials=True, origins=["http://localhost:3000"])
    
    # Init extensions
    db.init_app(app)
    migrate.init_app(app, db)
    bcrypt.init_app(app)
    JWTManager(app)
    
    JWTManager(app)
    
    # Add JWT error handlers
    from flask_jwt_extended.exceptions import JWTExtendedException
    
    @app.errorhandler(JWTExtendedException)
    def handle_jwt_error(e):
        print(f"JWT ERROR: {e}")
        return jsonify({"error": str(e)}), 422
    
    @app.errorhandler(Exception)
    def handle_general_error(e):
        print(f"GENERAL ERROR: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500
    
    @app.route("/")
    def index():
        return {"status": "ok", "message": "School Institute Management API is running"}
    
    from app.routes import auth_routes, course_routes, enrollment_routes, grade_routes
    app.register_blueprint(auth_routes.bp)
    app.register_blueprint(course_routes.bp)
    app.register_blueprint(enrollment_routes.bp)
    app.register_blueprint(grade_routes.bp)
    
    from app.middleware.error_handler import register_error_handlers
    register_error_handlers(app)
    
    return app