import pickle
import os

def save_model(model):
    model_path = os.path.join(os.path.dirname(__file__), 'ml_model', 'model.pkl')
    with open(model_path, 'wb') as file:
        pickle.dump(model, file)
    print(f"Model saved successfully at: {model_path}")

# Example usage:
# save_model(your_trained_model)