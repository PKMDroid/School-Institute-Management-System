from .auth import bp as auth_bp
from .users import bp as users_bp
from .health import bp as health_bp
from .school import bp as school_bp  
from .dashboard import bp as dashboard_bp  


def register_blueprints(app):
    app.register_blueprint(health_bp)
    app.register_blueprint(auth_bp)
    app.register_blueprint(users_bp)
    app.register_blueprint(school_bp)
    app.register_blueprint(dashboard_bp)
