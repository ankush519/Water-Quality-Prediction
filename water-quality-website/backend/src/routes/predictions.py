from flask import Blueprint, request, jsonify
from models.prediction import db, Prediction
import numpy as np
import pickle
import os

predictions_bp = Blueprint('predictions', __name__)

# Load the model
model_path = os.path.join(os.path.dirname(__file__), '../ml_model/model.pkl')
with open(model_path, 'rb') as file:
    model = pickle.load(file)

@predictions_bp.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        features = np.array([[
            float(data['ph']),
            float(data['hardness']),
            float(data['solids']),
            float(data['chloramines']),
            float(data['sulfate']),
            float(data['conductivity']),
            float(data['organic_carbon']),
            float(data['trihalomethanes']),
            float(data['turbidity'])
        ]])

        # Make prediction
        prediction = model.predict(features)[0]

        # Save prediction to database
        new_prediction = Prediction(
            ph=data['ph'],
            hardness=data['hardness'],
            solids=data['solids'],
            chloramines=data['chloramines'],
            sulfate=data['sulfate'],
            conductivity=data['conductivity'],
            organic_carbon=data['organic_carbon'],
            trihalomethanes=data['trihalomethanes'],
            turbidity=data['turbidity'],
            result=bool(prediction)
        )
        db.session.add(new_prediction)
        db.session.commit()

        return jsonify({
            'prediction': int(prediction),
            'prediction_id': new_prediction.id
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 400

@predictions_bp.route('/predictions', methods=['GET'])
def get_predictions():
    predictions = Prediction.query.order_by(Prediction.created_at.desc()).all()
    return jsonify([{
        'id': p.id,
        'ph': p.ph,
        'hardness': p.hardness,
        'solids': p.solids,
        'chloramines': p.chloramines,
        'sulfate': p.sulfate,
        'conductivity': p.conductivity,
        'organic_carbon': p.organic_carbon,
        'trihalomethanes': p.trihalomethanes,
        'turbidity': p.turbidity,
        'result': p.result,
        'created_at': p.created_at.isoformat()
    } for p in predictions])