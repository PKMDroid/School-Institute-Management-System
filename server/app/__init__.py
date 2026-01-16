import os
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv

from .config import Config
from .extensions import db, migrate, jwt
from .routes import register_blueprints

def create_app():
    # Load .env if present
    load_dotenv()

    app = Flask(__name__)
    app.config.from_object(Config)

    # Extensions
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)

    # CORS
    cors_origins = app.config.get("CORS_ORIGINS", "http://localhost:3000")
    CORS(app, resources={r"/*": {"origins": cors_origins.split(",")}}, supports_credentials=False)

    # Routes
    register_blueprints(app)

    return app
