from flask import Blueprint, jsonify, request
from app import db
from app.models.animal import Animal

animaux_bp = Blueprint('animaux', __name__)

@animaux_bp.route('/animaux', methods=['GET'])
def get_animaux():
    animaux = Animal.query.all()
    return jsonify([a.to_dict() for a in animaux])

@animaux_bp.route('/animaux/<int:id>', methods=['GET'])
def get_animal(id):
    a = Animal.query.get_or_404(id)
    data = a.to_dict()
    data['consultations'] = [c.to_dict() for c in a.consultations]
    return jsonify(data)

@animaux_bp.route('/animaux', methods=['POST'])
def create_animal():
    data = request.get_json()
    champs = ['proprietaire_id', 'nom', 'espece', 'race', 'date_naissance', 'poids_kg']
    for champ in champs:
        if data.get(champ) is None:
            return jsonify({'error': f'Champ manquant : {champ}'}), 400

    from datetime import date
    try:
        date_naissance = date.fromisoformat(data['date_naissance'])
    except ValueError:
        return jsonify({'error': 'Format de date invalide (YYYY-MM-DD)'}), 400

    a = Animal(
        proprietaire_id=data['proprietaire_id'],
        nom=data['nom'],
        espece=data['espece'],
        race=data['race'],
        date_naissance=date_naissance,
        poids_kg=float(data['poids_kg'])
    )
    db.session.add(a)
    db.session.commit()
    return jsonify(a.to_dict()), 201

@animaux_bp.route('/animaux/<int:id>', methods=['PUT'])
def update_animal(id):
    a = Animal.query.get_or_404(id)
    data = request.get_json()
    for champ in ['nom', 'espece', 'race', 'poids_kg']:
        if champ in data:
            setattr(a, champ, data[champ])
    db.session.commit()
    return jsonify(a.to_dict())

@animaux_bp.route('/animaux/<int:id>', methods=['DELETE'])
def delete_animal(id):
    a = Animal.query.get_or_404(id)
    if a.consultations:
        return jsonify({'error': 'Impossible de supprimer : cet animal a des consultations'}), 400
    db.session.delete(a)
    db.session.commit()
    return jsonify({'message': 'Animal supprimé'}), 200

@animaux_bp.route('/animaux/<int:id>/consultations', methods=['GET'])
def get_consultations_animal(id):
    a = Animal.query.get_or_404(id)
    return jsonify([c.to_dict() for c in a.consultations])