from flask import Blueprint, jsonify, request
from app import db
from app.models.veterinaire import Veterinaire

veterinaires_bp = Blueprint('veterinaires', __name__)

@veterinaires_bp.route('/veterinaires', methods=['GET'])
def get_veterinaires():
    veterinaires = Veterinaire.query.all()
    return jsonify([v.to_dict() for v in veterinaires])

@veterinaires_bp.route('/veterinaires', methods=['POST'])
def create_veterinaire():
    data = request.get_json()
    champs = ['nom', 'prenom', 'specialite', 'email']
    for champ in champs:
        if not data.get(champ):
            return jsonify({'error': f'Champ manquant : {champ}'}), 400

    v = Veterinaire(**{c: data[c] for c in champs})
    db.session.add(v)
    db.session.commit()
    return jsonify(v.to_dict()), 201

@veterinaires_bp.route('/veterinaires/<int:id>', methods=['PUT'])
def update_veterinaire(id):
    v = Veterinaire.query.get_or_404(id)
    data = request.get_json()
    for champ in ['nom', 'prenom', 'specialite', 'email']:
        if champ in data:
            setattr(v, champ, data[champ])
    db.session.commit()
    return jsonify(v.to_dict())

@veterinaires_bp.route('/veterinaires/<int:id>', methods=['DELETE'])
def delete_veterinaire(id):
    v = Veterinaire.query.get_or_404(id)
    if v.consultations:
        return jsonify({'error': 'Impossible de supprimer : ce vétérinaire a des consultations'}), 400
    db.session.delete(v)
    db.session.commit()
    return jsonify({'message': 'Vétérinaire supprimé'}), 200