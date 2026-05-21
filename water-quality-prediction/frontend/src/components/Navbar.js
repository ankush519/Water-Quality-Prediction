const React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav>
            <h1>Water Quality Prediction</h1>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/predict">Predict</Link></li>
                <li><Link to="/history">History</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/login">Login</Link></li>
            </ul>
        </nav>
    );
};

export default Navbar;