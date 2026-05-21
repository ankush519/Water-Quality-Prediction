# Water Quality Prediction Backend

This is the backend part of the Water Quality Prediction project. It is built using Python and Flask, providing RESTful APIs for the frontend application to interact with.

## Features

- User authentication (login and registration)
- Water quality prediction based on user input
- Data preprocessing for model input
- Integration with a trained machine learning model

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/water-quality-prediction.git
   cd water-quality-prediction/backend
   ```

2. Install the required packages:
   ```
   pip install -r requirements.txt
   ```

## Usage

1. Run the application:
   ```
   python src/app.py
   ```

2. The backend will be available at `http://localhost:5000`.

## API Endpoints

- **POST /api/auth/login**: Authenticate a user and return a token.
- **POST /api/auth/register**: Register a new user.
- **POST /api/predictions**: Submit data for water quality prediction.

## Model

The trained machine learning model is located in `src/ml_model/model.pkl`. The model is used to predict water quality based on user input.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.