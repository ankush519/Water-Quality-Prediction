import React from 'react';

const ResultDisplay = ({ prediction }) => {
    return (
        <div className="result-display">
            <h2>Prediction Results</h2>
            {prediction ? (
                <div>
                    <p>Water Quality Status: {prediction.status}</p>
                    <p>pH Level: {prediction.ph}</p>
                    <p>Turbidity: {prediction.turbidity}</p>
                    <p>Contaminants: {prediction.contaminants.join(', ')}</p>
                </div>
            ) : (
                <p>No prediction available. Please submit your data.</p>
            )}
        </div>
    );
};

export default ResultDisplay;