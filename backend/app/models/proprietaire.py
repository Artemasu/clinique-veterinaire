from app import db

class Proprietaire(db.Model):
    __tablename__ = 'proprietaires'

    id = db.Column(db.Integer, primary_key=True)
    nom = db.Column(db.String(100), nullable=False)
    prenom = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(150), nullable=False, unique=True)
    telephone = db.Column(db.String(20), nullable=False)
    adresse = db.Column(db.String(255), nullable=False)

    animaux = db.relationship('Animal', backref='proprietaire', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'nom': self.nom,
            'prenom': self.prenom,
            'email': self.email,
            'telephone': self.telephone,
            'adresse': self.adresse,
            'nb_animaux': len(self.animaux)
        }