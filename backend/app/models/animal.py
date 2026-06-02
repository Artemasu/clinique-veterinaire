from app import db

class Animal(db.Model):
    __tablename__ = 'animaux'

    id = db.Column(db.Integer, primary_key=True)
    proprietaire_id = db.Column(db.Integer, db.ForeignKey('proprietaires.id'), nullable=False)
    nom = db.Column(db.String(100), nullable=False)
    espece = db.Column(db.String(100), nullable=False)
    race = db.Column(db.String(100), nullable=False)
    date_naissance = db.Column(db.Date, nullable=False)
    poids_kg = db.Column(db.Float, nullable=False)

    consultations = db.relationship('Consultation', backref='animal', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'proprietaire_id': self.proprietaire_id,
            'nom': self.nom,
            'espece': self.espece,
            'race': self.race,
            'date_naissance': str(self.date_naissance),
            'poids_kg': self.poids_kg
        }