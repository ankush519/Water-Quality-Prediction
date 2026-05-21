from flask import Flask
from flask_cors import CORS
from routes.auth import auth_bp
from routes.predictions import predictions_bp

app = Flask(__name__)
CORS(app)

# Register blueprints
app.register_blueprint(auth_bp, url_prefix='/auth')
app.register_blueprint(predictions_bp, url_prefix='/predictions')

@app.route('/')
def home():
    return "Welcome to the Water Quality Prediction API!"

if __name__ == '__main__':
    app.run(debug=True)