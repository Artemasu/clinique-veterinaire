import os
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

db = SQLAlchemy()

def create_app():
    app = Flask(__name__)
    
    app.config["SQLALCHEMY_DATABASE_URI"] = os.environ.get("DATABASE_URL", "postgresql://postgres:postgres@db:5432/clinique")
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    
    db.init_app(app)
    CORS(app)
    
    from .routes.proprietaires import proprietaires_bp
    from .routes.animaux import animaux_bp
    from .routes.veterinaires import veterinaires_bp
    from .routes.consultations import consultations_bp
    
    app.register_blueprint(proprietaires_bp)
    app.register_blueprint(animaux_bp)
    app.register_blueprint(veterinaires_bp)
    app.register_blueprint(consultations_bp)

    # Créer les tables dans la BDD
    from .models import proprietaire, animal, veterinaire, consultation
    with app.app_context():
        db.create_all()
    
    return app