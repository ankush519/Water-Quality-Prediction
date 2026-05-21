from flask import Blueprint, request, jsonify
from ..models.prediction import Prediction
from ..ml_model.preprocessor import preprocess_input
from ..ml_model.model import predict_quality

predictions_bp = Blueprint('predictions', __name__)

@predictions_bp.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    if not data:
        return jsonify({'error': 'No input data provided'}), 400

    try:
        processed_data = preprocess_input(data)
        prediction_result = predict_quality(processed_data)
        prediction = Prediction(result=prediction_result)
        # Here you can save the prediction to the database if needed
        return jsonify({'prediction': prediction.result}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500