from datetime import datetime
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Prediction(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=True)
    ph = db.Column(db.Float, nullable=False)
    hardness = db.Column(db.Float, nullable=False)
    solids = db.Column(db.Float, nullable=False)
    chloramines = db.Column(db.Float, nullable=False)
    sulfate = db.Column(db.Float, nullable=False)
    conductivity = db.Column(db.Float, nullable=False)
    organic_carbon = db.Column(db.Float, nullable=False)
    trihalomethanes = db.Column(db.Float, nullable=False)
    turbidity = db.Column(db.Float, nullable=False)
    result = db.Column(db.Boolean, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)