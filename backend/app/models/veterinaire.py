from app import db

class Veterinaire(db.Model):
    __tablename__ = 'veterinaires'

    id = db.Column(db.Integer, primary_key=True)
    nom = db.Column(db.String(100), nullable=False)
    prenom = db.Column(db.String(100), nullable=False)
    specialite = db.Column(db.String(150), nullable=False)
    email = db.Column(db.String(150), nullable=False, unique=True)

    consultations = db.relationship('Consultation', backref='veterinaire', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'nom': self.nom,
            'prenom': self.prenom,
            'specialite': self.specialite,
            'email': self.email
        }