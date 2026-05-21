import React from 'react';

const About = () => {
    return (
        <div>
            <h1>About Water Quality Prediction</h1>
            <p>
                This application is designed to predict water quality based on various input parameters. 
                Our goal is to provide users with an easy-to-use interface to assess the quality of water 
                and make informed decisions regarding water safety.
            </p>
            <h2>Features</h2>
            <ul>
                <li>Real-time water quality predictions</li>
                <li>User authentication and history tracking</li>
                <li>Comprehensive dashboard for data visualization</li>
            </ul>
            <h2>How It Works</h2>
            <p>
                Users can input relevant data through the prediction form, and our trained machine learning 
                model will analyze the data to provide predictions. The results can be viewed on the results 
                display page, and users can track their prediction history.
            </p>
        </div>
    );
};

export default About;