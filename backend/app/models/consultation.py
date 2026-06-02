from app import db
from datetime import date

class Consultation(db.Model):
    __tablename__ = 'consultations'

    id = db.Column(db.Integer, primary_key=True)
    animal_id = db.Column(db.Integer, db.ForeignKey('animaux.id'), nullable=False)
    veterinaire_id = db.Column(db.Integer, db.ForeignKey('veterinaires.id'), nullable=False)
    date = db.Column(db.Date, nullable=False)
    motif = db.Column(db.String(255), nullable=False)
    diagnostic = db.Column(db.Text, nullable=False)
    traitement = db.Column(db.Text, nullable=False)
    tarif = db.Column(db.Float, nullable=False)

    def to_dict(self):
        return {
            'id': self.id,
            'animal_id': self.animal_id,
            'veterinaire_id': self.veterinaire_id,
            'date': str(self.date),
            'motif': self.motif,
            'diagnostic': self.diagnostic,
            'traitement': self.traitement,
            'tarif': self.tarif
        }