import React, { useState } from 'react';
import PredictionForm from '../components/PredictionForm';
import ResultDisplay from '../components/ResultDisplay';
import { makePrediction } from '../utils/api';

const Predict = () => {
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handlePrediction = async (formData) => {
        setLoading(true);
        setError(null);
        try {
            const predictionResult = await makePrediction(formData);
            setResult(predictionResult);
        } catch (err) {
            setError('Error making prediction. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1>Water Quality Prediction</h1>
            <PredictionForm onSubmit={handlePrediction} />
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {result && <ResultDisplay result={result} />}
        </div>
    );
};

export default Predict;