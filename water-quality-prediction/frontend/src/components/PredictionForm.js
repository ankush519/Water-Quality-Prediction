import React, { useState } from 'react';

const PredictionForm = () => {
    const [inputData, setInputData] = useState({
        parameter1: '',
        parameter2: '',
        parameter3: '',
        // Add more parameters as needed
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInputData({
            ...inputData,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Call the API to get prediction
        try {
            const response = await fetch('/api/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(inputData),
            });
            const result = await response.json();
            // Handle the result (e.g., display it in ResultDisplay)
        } catch (error) {
            console.error('Error fetching prediction:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Parameter 1:</label>
                <input type="text" name="parameter1" value={inputData.parameter1} onChange={handleChange} />
            </div>
            <div>
                <label>Parameter 2:</label>
                <input type="text" name="parameter2" value={inputData.parameter2} onChange={handleChange} />
            </div>
            <div>
                <label>Parameter 3:</label>
                <input type="text" name="parameter3" value={inputData.parameter3} onChange={handleChange} />
            </div>
            {/* Add more input fields as needed */}
            <button type="submit">Predict</button>
        </form>
    );
};

export default PredictionForm;