from flask import Blueprint, jsonify, request
from app import db
from app.models.consultation import Consultation
from datetime import date

consultations_bp = Blueprint('consultations', __name__)

@consultations_bp.route('/consultations', methods=['GET'])
def get_consultations():
    consultations = Consultation.query.all()
    return jsonify([c.to_dict() for c in consultations])

@consultations_bp.route('/consultations', methods=['POST'])
def create_consultation():
    data = request.get_json()
    champs = ['animal_id', 'veterinaire_id', 'date', 'motif', 'diagnostic', 'traitement', 'tarif']
    for champ in champs:
        if data.get(champ) is None:
            return jsonify({'error': f'Champ manquant : {champ}'}), 400

    try:
        date_consult = date.fromisoformat(data['date'])
    except ValueError:
        return jsonify({'error': 'Format de date invalide (YYYY-MM-DD)'}), 400

    if date_consult > date.today():
        return jsonify({'error': 'La date ne peut pas être dans le futur'}), 400

    if float(data['tarif']) < 0:
        return jsonify({'error': 'Le tarif doit être positif ou nul'}), 400

    c = Consultation(
        animal_id=data['animal_id'],
        veterinaire_id=data['veterinaire_id'],
        date=date_consult,
        motif=data['motif'],
        diagnostic=data['diagnostic'],
        traitement=data['traitement'],
        tarif=float(data['tarif'])
    )
    db.session.add(c)
    db.session.commit()
    return jsonify(c.to_dict()), 201

@consultations_bp.route('/consultations/<int:id>', methods=['DELETE'])
def delete_consultation(id):
    c = Consultation.query.get_or_404(id)
    db.session.delete(c)
    db.session.commit()
    return jsonify({'message': 'Consultation supprimée'}), 200

@consultations_bp.route('/consultations/<int:id>', methods=['PUT'])
def update_consultation(id):
    c = Consultation.query.get_or_404(id)
    data = request.get_json()

    if 'date' in data:
        try:
            date_consult = date.fromisoformat(data['date'])
        except ValueError:
            return jsonify({'error': 'Format de date invalide (YYYY-MM-DD)'}), 400
        if date_consult > date.today():
            return jsonify({'error': 'La date ne peut pas être dans le futur'}), 400
        c.date = date_consult

    if 'tarif' in data:
        if float(data['tarif']) < 0:
            return jsonify({'error': 'Le tarif doit être positif ou nul'}), 400
        c.tarif = float(data['tarif'])

    for champ in ['animal_id', 'veterinaire_id', 'motif', 'diagnostic', 'traitement']:
        if champ in data:
            setattr(c, champ, data[champ])

    db.session.commit()
    return jsonify(c.to_dict())