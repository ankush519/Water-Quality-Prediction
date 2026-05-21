import os
from flask import Flask
from flask_cors import CORS
from models.prediction import db
from routes.predictions import predictions_bp

# Add this before app configuration
os.makedirs('instance', exist_ok=True)

app = Flask(__name__)
CORS(app)

# Database configuration
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///instance/water_quality.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize extensions
db.init_app(app)

# Register blueprints
app.register_blueprint(predictions_bp)

# Create tables
with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(debug=True)