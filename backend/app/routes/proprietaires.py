from flask import Blueprint, jsonify, request
from app import db
from app.models.proprietaire import Proprietaire

proprietaires_bp = Blueprint('proprietaires', __name__)

@proprietaires_bp.route('/proprietaires', methods=['GET'])
def get_proprietaires():
    proprietaires = Proprietaire.query.all()
    return jsonify([p.to_dict() for p in proprietaires])

@proprietaires_bp.route('/proprietaires/<int:id>', methods=['GET'])
def get_proprietaire(id):
    p = Proprietaire.query.get_or_404(id)
    data = p.to_dict()
    data['animaux'] = [a.to_dict() for a in p.animaux]
    return jsonify(data)

@proprietaires_bp.route('/proprietaires', methods=['POST'])
def create_proprietaire():
    data = request.get_json()
    champs = ['nom', 'prenom', 'email', 'telephone', 'adresse']
    for champ in champs:
        if not data.get(champ):
            return jsonify({'error': f'Champ manquant : {champ}'}), 400

    p = Proprietaire(**{c: data[c] for c in champs})
    db.session.add(p)
    db.session.commit()
    return jsonify(p.to_dict()), 201

@proprietaires_bp.route('/proprietaires/<int:id>', methods=['PUT'])
def update_proprietaire(id):
    p = Proprietaire.query.get_or_404(id)
    data = request.get_json()
    for champ in ['nom', 'prenom', 'email', 'telephone', 'adresse']:
        if champ in data:
            setattr(p, champ, data[champ])
    db.session.commit()
    return jsonify(p.to_dict())

@proprietaires_bp.route('/proprietaires/<int:id>', methods=['DELETE'])
def delete_proprietaire(id):
    p = Proprietaire.query.get_or_404(id)
    if p.animaux:
        return jsonify({'error': 'Impossible de supprimer : ce propriétaire a des animaux'}), 400
    db.session.delete(p)
    db.session.commit()
    return jsonify({'message': 'Propriétaire supprimé'}), 200