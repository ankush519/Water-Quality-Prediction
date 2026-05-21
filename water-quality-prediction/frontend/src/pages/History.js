import React, { useEffect, useState } from 'react';
import axios from 'axios';

const History = () => {
    const [predictions, setPredictions] = useState([]);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const response = await axios.get('/api/predictions/history');
                setPredictions(response.data);
            } catch (error) {
                console.error('Error fetching prediction history:', error);
            }
        };

        fetchHistory();
    }, []);

    return (
        <div>
            <h1>Prediction History</h1>
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Input Data</th>
                        <th>Predicted Quality</th>
                    </tr>
                </thead>
                <tbody>
                    {predictions.map((prediction) => (
                        <tr key={prediction.id}>
                            <td>{new Date(prediction.date).toLocaleString()}</td>
                            <td>{JSON.stringify(prediction.inputData)}</td>
                            <td>{prediction.predictedQuality}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default History;