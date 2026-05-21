import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import pickle
import os

def train_and_save_model():
    # Create ml_model directory if it doesn't exist
    os.makedirs('ml_model', exist_ok=True)
    
    # Load your dataset (replace with your actual dataset path)
    try:
        df = pd.read_csv('../data/water_quality.csv')  # Adjust path to your dataset
    except FileNotFoundError:
        print("Error: Dataset not found!")
        return
    
    # Prepare features and target
    X = df.drop('Potability', axis=1)  # Adjust column name if different
    y = df['Potability']
    
    # Train model
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X, y)
    
    # Save the model
    model_path = os.path.join('ml_model', 'model.pkl')
    with open(model_path, 'wb') as file:
        pickle.dump(model, file)
    
    print(f"Model trained and saved successfully at: {model_path}")

if __name__ == "__main__":
    train_and_save_model()