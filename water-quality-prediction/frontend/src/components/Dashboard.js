import React from 'react';
import Navbar from './Navbar';
import PredictionForm from './PredictionForm';
import ResultDisplay from './ResultDisplay';

const Dashboard = () => {
    return (
        <div>
            <Navbar />
            <h1>Water Quality Prediction Dashboard</h1>
            <PredictionForm />
            <ResultDisplay />
        </div>
    );
};

export default Dashboard;