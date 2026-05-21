# Water Quality Prediction Project

This project is a full-stack web application designed to predict water quality based on user input. It consists of a frontend built with React and a backend powered by Flask. The application allows users to input various parameters related to water quality and receive predictions based on a trained machine learning model.

## Project Structure

```
water-quality-prediction
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── utils
│   │   └── App.js
│   ├── package.json
│   └── README.md
├── backend
│   ├── src
│   │   ├── models
│   │   ├── routes
│   │   ├── ml_model
│   │   └── app.py
│   ├── requirements.txt
│   └── README.md
├── database
│   └── schema.sql
└── README.md
```

## Features

- **User Authentication**: Users can register and log in to access personalized features.
- **Water Quality Prediction**: Users can input data to receive predictions about water quality.
- **History Tracking**: Users can view their past predictions.
- **Information Page**: Provides details about the application and its purpose.

## Technologies Used

- **Frontend**: React, JavaScript, HTML, CSS
- **Backend**: Flask, Python
- **Database**: SQL (schema defined in `database/schema.sql`)
- **Machine Learning**: Trained model stored in `backend/src/ml_model/model.pkl`

## Getting Started

### Prerequisites

- Node.js and npm for the frontend
- Python and pip for the backend

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the frontend directory and install dependencies:
   ```
   cd frontend
   npm install
   ```

3. Navigate to the backend directory and install dependencies:
   ```
   cd backend
   pip install -r requirements.txt
   ```

4. Set up the database using the schema in `database/schema.sql`.

### Running the Application

- Start the backend server:
  ```
  cd backend
  python src/app.py
  ```

- Start the frontend application:
  ```
  cd frontend
  npm start
  ```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License

This project is licensed under the MIT License.