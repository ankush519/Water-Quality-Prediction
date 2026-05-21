import os

model_path = os.path.join(os.path.dirname(__file__), 'ml_model', 'model.pkl')

if os.path.exists(model_path):
    print(f"Model file exists at: {model_path}")
else:
    print(f"Model file not found at: {model_path}")
    print("Please ensure your trained model is saved as 'model.pkl' in the ml_model directory")